'use client'

import { useEffect, useRef, useState } from 'react'
import { FileDown, Loader2 } from 'lucide-react'
import { getToken, useAuthStore } from '@/stores/authStore'
import { downloadHwpxReport } from '@/lib/hwpxReport'
import type { AccessLogSummary, ReportPeriod } from './accessLogReport'
import { buildAccessLogReport, daysBetween, kstToday, MAX_REPORT_DAYS, PERIOD_OPTIONS, periodRange } from './accessLogReport'

const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080'

type Status = { kind: 'idle' } | { kind: 'busy' } | { kind: 'done' } | { kind: 'error'; message: string }

async function fetchSummary(from: string, to: string, signal: AbortSignal): Promise<AccessLogSummary> {
    const token = getToken()
    const res = await fetch(`${API}/api/access-log/summary?from=${from}&to=${to}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        signal,
    })
    if (res.status === 401) {
        window.location.href = '/login'
        throw new Error('로그인이 필요합니다.')
    }
    if (res.status === 403) throw new Error('접속 로그를 볼 권한이 없습니다.')
    const json: { success: boolean; message: string; data: AccessLogSummary } = await res.json().catch(() => ({
        success: false,
        message: `통계를 불러오지 못했습니다. (HTTP ${res.status})`,
        data: null as unknown as AccessLogSummary,
    }))
    if (!res.ok || !json.success) throw new Error(json.message || '통계를 불러오지 못했습니다.')
    return json.data
}

/** 접속 로그 → 한글 보고서: 기간을 고르고 누르면 기간 통계를 받아 차트·표가 든 .hwpx를 내려받는다 */
export default function AccessLogReportBar() {
    const user = useAuthStore((s) => s.user)
    const today = kstToday()
    const [period, setPeriod] = useState<ReportPeriod>('last7')
    const [customFrom, setCustomFrom] = useState(() => periodRange('last7', today)[0])
    const [customTo, setCustomTo] = useState(today)
    const [status, setStatus] = useState<Status>({ kind: 'idle' })
    const abortRef = useRef<AbortController | null>(null)

    useEffect(() => () => abortRef.current?.abort(), [])
    useEffect(() => {
        if (status.kind !== 'done') return
        const t = setTimeout(() => setStatus({ kind: 'idle' }), 4000)
        return () => clearTimeout(t)
    }, [status])

    const [from, to] = period === 'custom' ? [customFrom, customTo] : periodRange(period, today)
    const rangeError = !from || !to
        ? '기간을 골라 주세요.'
        : from > to
          ? '시작일이 종료일보다 늦습니다.'
          : daysBetween(from, to) > MAX_REPORT_DAYS
            ? `기간은 최대 ${MAX_REPORT_DAYS}일까지 고를 수 있습니다.`
            : null

    const onDownload = async () => {
        if (rangeError || abortRef.current) return
        const controller = new AbortController()
        abortRef.current = controller
        setStatus({ kind: 'busy' })
        try {
            const summary = await fetchSummary(from, to, controller.signal)
            const author = user?.nickname || user?.userName || user?.userId || '-'
            await downloadHwpxReport(buildAccessLogReport(summary, author))
            if (!controller.signal.aborted) setStatus({ kind: 'done' })
        } catch (e) {
            if (!controller.signal.aborted) {
                setStatus({ kind: 'error', message: e instanceof Error ? e.message : '보고서를 만들지 못했습니다.' })
            }
        } finally {
            if (abortRef.current === controller) abortRef.current = null
        }
    }

    const busy = status.kind === 'busy'
    const fieldStyle = {
        background: 'var(--bg-page)',
        border: '1px solid var(--border)',
        color: 'var(--text-primary)',
    }
    const message = rangeError ?? (status.kind === 'error' ? status.message : null)

    return (
        <div className="flex flex-wrap items-center gap-2">
            <label className="sr-only" htmlFor="access-report-period">보고서 기간</label>
            <select
                id="access-report-period"
                value={period}
                onChange={(e) => setPeriod(e.target.value as ReportPeriod)}
                disabled={busy}
                className="h-8 rounded-lg px-2 text-[13px]"
                style={fieldStyle}
            >
                {PERIOD_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                ))}
            </select>
            {period === 'custom' ? (
                <>
                    <input
                        type="date"
                        aria-label="시작일"
                        value={customFrom}
                        max={today}
                        onChange={(e) => setCustomFrom(e.target.value)}
                        disabled={busy}
                        className="h-8 rounded-lg px-2 text-[13px]"
                        style={fieldStyle}
                    />
                    <span className="text-[13px]" style={{ color: 'var(--text-faint)' }}>~</span>
                    <input
                        type="date"
                        aria-label="종료일"
                        value={customTo}
                        max={today}
                        onChange={(e) => setCustomTo(e.target.value)}
                        disabled={busy}
                        className="h-8 rounded-lg px-2 text-[13px]"
                        style={fieldStyle}
                    />
                </>
            ) : (
                <span className="text-[12px] tabular-nums" style={{ color: 'var(--text-faint)' }}>
                    {from} ~ {to}
                </span>
            )}
            <button
                type="button"
                onClick={onDownload}
                disabled={busy || rangeError !== null}
                aria-busy={busy}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-[13px] font-medium transition-opacity disabled:cursor-default disabled:opacity-50"
                style={{ background: 'var(--accent)', color: '#fff' }}
            >
                {busy ? <Loader2 size={14} className="animate-spin" aria-hidden="true" /> : <FileDown size={14} aria-hidden="true" />}
                {busy ? '보고서 만드는 중…' : '보고서 받기 (한글)'}
            </button>
            <span aria-live="polite" className="text-[12px]">
                {message && <span role="alert" style={{ color: '#ef4444' }}>{message}</span>}
                {!message && status.kind === 'done' && <span style={{ color: 'var(--text-muted)' }}>보고서를 내려받았습니다.</span>}
            </span>
        </div>
    )
}
