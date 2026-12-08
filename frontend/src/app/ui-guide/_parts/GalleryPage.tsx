'use client'

import { useCallback, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { Search, SearchX, X } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'
import Header from '@/components/layout/Header'
import { FOCUS_RING } from '@/app/_dashboard/DashboardCard'
import { CATEGORY_INFO, CATEGORY_ORDER, type GuideCategory, type GuideEntry } from '../types'
import { MOTION_ENTRIES } from '../_catalog/motion'
import { COMPONENT_ENTRIES } from '../_catalog/components'
import { LAYOUT_ENTRIES } from '../_catalog/layouts'
import { STYLE_ENTRIES } from '../_catalog/styles'
import { NAVIGATION_ENTRIES } from '../_catalog/navigation'
import { STATE_ENTRIES } from '../_catalog/states'
import { DATA_ENTRIES } from '../_catalog/data'
import { TYPOGRAPHY_ENTRIES } from '../_catalog/typography'
import { COLOR_ENTRIES } from '../_catalog/color'
import Tile from './Tile'
import DetailDialog from './DetailDialog'

const ENTRIES: Record<GuideCategory, GuideEntry[]> = {
    motion: MOTION_ENTRIES,
    components: COMPONENT_ENTRIES,
    navigation: NAVIGATION_ENTRIES,
    states: STATE_ENTRIES,
    layouts: LAYOUT_ENTRIES,
    data: DATA_ENTRIES,
    typography: TYPOGRAPHY_ENTRIES,
    color: COLOR_ENTRIES,
    styles: STYLE_ENTRIES,
}

/** 한글 이름 · 영어 이름 · 다른 이름 · 설명에서 검색어를 찾는다 */
function matches(entry: GuideEntry, query: string): boolean {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return [entry.name, entry.en, ...(entry.aka ?? []), entry.summary].join(' ').toLowerCase().includes(q)
}

interface GalleryPageProps {
    category: GuideCategory
}

/** UI 도감 한 묶음: 소개 · 검색 · 갈래별 타일 갤러리 · 상세 창 */
export default function GalleryPage({ category }: GalleryPageProps) {
    const info = CATEGORY_INFO[category]
    const all = ENTRIES[category]

    const [query, setQuery] = useState('')
    const [group, setGroup] = useState<string | null>(null)
    const [openIndex, setOpenIndex] = useState<number | null>(null)
    const tileRefs = useRef<(HTMLButtonElement | null)[]>([])

    // 번호는 갈래 순서대로 정렬한 전체 목록 기준이라 검색해도 바뀌지 않는다
    const ordered = useMemo(
        () => info.groups.flatMap((g) => all.filter((e) => e.group === g)),
        [all, info.groups],
    )
    const searched = useMemo(() => ordered.filter((e) => matches(e, query)), [ordered, query])
    const visible = group ? searched.filter((e) => e.group === group) : searched

    // 닫으면 마지막으로 보던 타일로 초점을 돌려준다 (키보드 사용자가 자리를 잃지 않게)
    const close = useCallback(() => {
        if (openIndex !== null) tileRefs.current[openIndex]?.focus()
        setOpenIndex(null)
    }, [openIndex])
    const step = useCallback(
        (delta: number) => setOpenIndex((idx) => (idx === null ? idx : (idx + delta + ordered.length) % ordered.length)),
        [ordered.length],
    )
    const prev = useCallback(() => step(-1), [step])
    const next = useCallback(() => step(1), [step])

    const chip = (active: boolean) => ({
        background: active ? 'var(--accent)' : 'var(--bg-surface)',
        color: active ? '#fff' : 'var(--text-muted)',
        border: '1px solid ' + (active ? 'var(--accent)' : 'var(--border)'),
    })

    return (
        <div className="ug-root flex min-h-screen" style={{ background: 'var(--bg-page)' }}>
            <Sidebar />
            <div className="flex min-w-0 flex-1 flex-col">
                <Header title={info.label} breadcrumb={['UI 도감', info.label]} />

                <main className="flex-1 space-y-4 p-4 sm:p-5">
                    {/* 다른 묶음으로 가기 */}
                    <nav aria-label="UI 도감 묶음" className="flex flex-wrap gap-1.5">
                        {CATEGORY_ORDER.map((key) => {
                            const c = CATEGORY_INFO[key]
                            const active = key === category
                            return (
                                <Link
                                    key={key}
                                    href={c.href}
                                    aria-current={active ? 'page' : undefined}
                                    className={`rounded-full px-3 py-1 text-xs font-medium ${FOCUS_RING}`}
                                    style={chip(active)}
                                >
                                    {c.label} {ENTRIES[key].length}
                                </Link>
                            )
                        })}
                    </nav>

                    {/* 소개 */}
                    <section className="space-y-3">
                        <span
                            className="inline-block rounded-full px-3 py-0.5 text-xs font-bold"
                            style={{ background: 'var(--accent-bg)', color: 'var(--accent)' }}
                        >
                            {info.badge} {all.length}가지
                        </span>
                        <h2 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                            <span style={{ color: 'var(--text-primary)' }}>{info.headline[0]}</span>
                            <br />
                            <span style={{ color: 'var(--accent)' }}>{info.headline[1]}</span>
                        </h2>
                        <p className="max-w-2xl text-[13px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                            {info.desc}
                        </p>

                        <div className="flex flex-wrap items-center gap-2">
                            <div className="relative w-full max-w-xs">
                                <Search size={14} aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-faint)' }} />
                                <input
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="이름 검색 (한글 · 영어)"
                                    aria-label={`${info.label} 검색`}
                                    className={`w-full rounded-lg py-2 pl-9 pr-8 text-sm outline-none ${FOCUS_RING}`}
                                    style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
                                />
                                {query && (
                                    <button
                                        type="button"
                                        onClick={() => setQuery('')}
                                        aria-label="검색어 지우기"
                                        className={`absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 ${FOCUS_RING}`}
                                        style={{ color: 'var(--text-faint)' }}
                                    >
                                        <X size={14} aria-hidden="true" />
                                    </button>
                                )}
                            </div>
                            <div className="flex flex-wrap gap-1.5" role="group" aria-label="갈래 고르기">
                                <button type="button" aria-pressed={group === null} onClick={() => setGroup(null)} className={`rounded-full px-3 py-1 text-xs font-medium ${FOCUS_RING}`} style={chip(group === null)}>
                                    전체 {searched.length}
                                </button>
                                {info.groups.map((g) => (
                                    <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)} className={`rounded-full px-3 py-1 text-xs font-medium ${FOCUS_RING}`} style={chip(group === g)}>
                                        {g} {searched.filter((e) => e.group === g).length}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* 갈래별 타일 */}
                    {visible.length === 0 ? (
                        <div className="flex flex-col items-center gap-1 rounded-xl px-4 py-14 text-center" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                            <SearchX size={24} aria-hidden="true" style={{ color: 'var(--text-faint)' }} />
                            <p className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>
                                {query ? <>&quot;{query}&quot;에 맞는 이름이 없어요</> : '아직 준비 중이에요'}
                            </p>
                            {query && (
                                <p className="text-xs" style={{ color: 'var(--text-faint)' }}>
                                    영어 이름이나 다른 이름으로도 찾아 보세요
                                </p>
                            )}
                        </div>
                    ) : (
                        info.groups.map((g) => {
                            const list = visible.filter((e) => e.group === g)
                            if (list.length === 0) return null
                            return (
                                <section key={g} aria-label={g} className="space-y-2">
                                    <h3 className="flex items-baseline gap-2 text-sm font-bold" style={{ color: 'var(--text-secondary)' }}>
                                        {g}
                                        <span className="text-xs font-medium" style={{ color: 'var(--text-faint)' }}>
                                            {list.length}
                                        </span>
                                    </h3>
                                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                                        {list.map((e) => {
                                            const idx = ordered.indexOf(e)
                                            return (
                                                <Tile
                                                    key={e.id}
                                                    ref={(el) => {
                                                        tileRefs.current[idx] = el
                                                    }}
                                                    entry={e}
                                                    no={idx + 1}
                                                    onOpen={() => setOpenIndex(idx)}
                                                />
                                            )
                                        })}
                                    </div>
                                </section>
                            )
                        })
                    )}
                </main>
            </div>

            {openIndex !== null && ordered[openIndex] && (
                <DetailDialog
                    entry={ordered[openIndex]}
                    no={openIndex + 1}
                    total={ordered.length}
                    onClose={close}
                    onPrev={prev}
                    onNext={next}
                />
            )}
        </div>
    )
}
