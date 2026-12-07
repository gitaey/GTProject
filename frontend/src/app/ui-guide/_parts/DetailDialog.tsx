'use client'

import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, Lightbulb, X } from 'lucide-react'
import { FOCUS_RING } from '@/app/_dashboard/DashboardCard'
import type { GuideEntry } from '../types'
import CodeBlock from './CodeBlock'
import Stage from './Stage'

interface DetailDialogProps {
    entry: GuideEntry
    no: number
    total: number
    onClose: () => void
    onPrev: () => void
    onNext: () => void
}

/** 타일을 누르면 뜨는 상세 창: 큰 미리보기 · 다른 이름 · 설명 · 언제 쓰나 · 코드. ←/→ 로 넘기고 Esc 로 닫는다 */
export default function DetailDialog({ entry, no, total, onClose, onPrev, onNext }: DetailDialogProps) {
    const closeRef = useRef<HTMLButtonElement>(null)
    const titleId = 'ug-detail-title'

    useEffect(() => {
        closeRef.current?.focus()
        const prevOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        return () => {
            document.body.style.overflow = prevOverflow
        }
    }, [])

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
            else if (e.key === 'ArrowLeft') onPrev()
            else if (e.key === 'ArrowRight') onNext()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [onClose, onPrev, onNext])

    const navBtn = `inline-flex h-8 w-8 items-center justify-center rounded-lg ${FOCUS_RING}`
    const navStyle = { border: '1px solid var(--border)', color: 'var(--text-muted)', background: 'var(--bg-surface)' }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
            style={{ background: 'rgba(15, 23, 42, 0.5)' }}
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose()
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="flex max-h-full w-full max-w-4xl flex-col overflow-hidden rounded-2xl shadow-2xl"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
            >
                {/* 머리줄 */}
                <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <span className="text-xs tabular-nums" style={{ color: 'var(--text-faint)' }}>
                        {no} / {total}
                    </span>
                    <div className="ml-auto flex items-center gap-1.5">
                        <button type="button" onClick={onPrev} aria-label="이전 용어" className={navBtn} style={navStyle}>
                            <ChevronLeft size={16} aria-hidden="true" />
                        </button>
                        <button type="button" onClick={onNext} aria-label="다음 용어" className={navBtn} style={navStyle}>
                            <ChevronRight size={16} aria-hidden="true" />
                        </button>
                        <button ref={closeRef} type="button" onClick={onClose} aria-label="닫기" className={navBtn} style={navStyle}>
                            <X size={16} aria-hidden="true" />
                        </button>
                    </div>
                </div>

                <div className="grid min-h-0 flex-1 overflow-y-auto md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                    {/* 큰 미리보기 */}
                    <div className="p-4 md:p-5">
                        <div className="overflow-hidden rounded-xl" style={{ border: '1px solid var(--border)' }}>
                            <Stage key={entry.id}>{entry.preview}</Stage>
                        </div>
                    </div>

                    {/* 설명 */}
                    <div className="min-w-0 space-y-4 px-4 pb-5 md:py-5 md:pl-1 md:pr-5">
                        <div>
                            <p className="text-sm font-bold tabular-nums" style={{ color: 'var(--accent)' }}>
                                {String(no).padStart(2, '0')} · {entry.group}
                            </p>
                            <h2 id={titleId} className="mt-0.5 text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                                {entry.name}
                            </h2>
                            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                                {entry.en}
                            </p>
                            {entry.aka && entry.aka.length > 0 && (
                                <div className="mt-2 flex flex-wrap gap-1.5">
                                    <span className="text-xs" style={{ color: 'var(--text-faint)' }}>
                                        다른 이름
                                    </span>
                                    {entry.aka.map((a) => (
                                        <span
                                            key={a}
                                            className="rounded-full px-2 py-0.5 text-[11px]"
                                            style={{ background: 'var(--bg-hover)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
                                        >
                                            {a}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        <section className="space-y-1">
                            <h3 className="text-xs font-semibold" style={{ color: 'var(--text-faint)' }}>
                                무엇인가요?
                            </h3>
                            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                {entry.summary}
                            </p>
                        </section>

                        <section className="space-y-1">
                            <h3 className="text-xs font-semibold" style={{ color: 'var(--text-faint)' }}>
                                언제 쓰나요?
                            </h3>
                            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                {entry.when}
                            </p>
                        </section>

                        {entry.tip && (
                            <p
                                className="flex gap-2 rounded-lg px-3 py-2.5 text-[13px] leading-relaxed"
                                style={{ background: 'var(--accent-bg)', color: 'var(--text-secondary)' }}
                            >
                                <Lightbulb size={15} aria-hidden="true" className="mt-0.5 shrink-0" style={{ color: 'var(--accent)' }} />
                                <span>{entry.tip}</span>
                            </p>
                        )}
                    </div>
                </div>

                {/* 코드 */}
                <div className="max-h-[38vh] shrink-0 overflow-y-auto" style={{ background: 'var(--bg-page)' }}>
                    <CodeBlock code={entry.code} />
                </div>
            </div>
        </div>
    )
}
