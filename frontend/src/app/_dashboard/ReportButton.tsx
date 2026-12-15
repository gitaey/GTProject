'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { FileDown, Loader2 } from 'lucide-react'
import { useAuthStore } from '@/stores/authStore'
import { downloadHwpxReport } from '@/lib/hwpxReport'
import { buildDashboardReport, gatherDashboardReportData } from './dashboardReport'
import type { DashboardReportScope } from './dashboardReport'

interface ReportButtonProps {
    scope: DashboardReportScope
}

type Status = { kind: 'idle' } | { kind: 'busy' } | { kind: 'done' } | { kind: 'error'; message: string }

/**
 * "보고서 받기(한글)" — 누를 때 대시보드 숫자를 다시 모아 한글(.hwpx) 보고서로 내려받는다.
 * 누르기 전에는 요청 0. 같은 단추를 연달아 눌러도 한 번만 진행한다.
 */
export default function ReportButton({ scope }: ReportButtonProps) {
    const user = useAuthStore((s) => s.user)
    const [status, setStatus] = useState<Status>({ kind: 'idle' })
    const abortRef = useRef<AbortController | null>(null)

    useEffect(() => () => abortRef.current?.abort(), [])

    // "내려받았습니다"는 잠시 뒤 사라진다
    useEffect(() => {
        if (status.kind !== 'done') return
        const t = setTimeout(() => setStatus({ kind: 'idle' }), 4000)
        return () => clearTimeout(t)
    }, [status])

    const onClick = useCallback(async () => {
        if (!user || abortRef.current) return
        const controller = new AbortController()
        abortRef.current = controller
        setStatus({ kind: 'busy' })
        try {
            const data = await gatherDashboardReportData(scope, user.role, user.nickname || user.userId, controller.signal)
            await downloadHwpxReport(buildDashboardReport(data))
            if (!controller.signal.aborted) setStatus({ kind: 'done' })
        } catch (e) {
            if (!controller.signal.aborted) {
                setStatus({ kind: 'error', message: e instanceof Error ? e.message : '보고서를 만들지 못했습니다.' })
            }
        } finally {
            if (abortRef.current === controller) abortRef.current = null
        }
    }, [scope, user])

    const busy = status.kind === 'busy'
    return (
        <div className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1">
            <span aria-live="polite" className="text-[12px]">
                {status.kind === 'done' && <span style={{ color: 'var(--text-muted)' }}>보고서를 내려받았습니다.</span>}
                {status.kind === 'error' && (
                    <span role="alert" style={{ color: '#ef4444' }}>
                        {status.message}
                    </span>
                )}
            </span>
            <button
                type="button"
                onClick={onClick}
                disabled={busy || !user}
                aria-busy={busy}
                title="대시보드 현황을 한글(.hwpx) 보고서로 내려받습니다"
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12.5px] font-medium transition-opacity disabled:cursor-default disabled:opacity-60"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
            >
                {busy ? (
                    <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                ) : (
                    <FileDown size={14} aria-hidden="true" style={{ color: 'var(--accent)' }} />
                )}
                {busy ? '보고서 만드는 중…' : '보고서 받기 (한글)'}
            </button>
        </div>
    )
}
