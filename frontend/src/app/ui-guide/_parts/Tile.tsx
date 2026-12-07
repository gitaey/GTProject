'use client'

import { forwardRef } from 'react'
import { FOCUS_RING } from '@/app/_dashboard/DashboardCard'
import type { GuideEntry } from '../types'
import Stage from './Stage'

interface TileProps {
    entry: GuideEntry
    /** 01, 02 … 로 보여 줄 번호 */
    no: number
    onOpen: () => void
}

/** 갤러리 타일: 계속 움직이는 미리보기 + 번호 · 한글 이름 · 영어 이름. 누르면 상세 창 */
const Tile = forwardRef<HTMLButtonElement, TileProps>(function Tile({ entry, no, onOpen }, ref) {
    return (
        <button
            ref={ref}
            type="button"
            id={entry.id}
            onClick={onOpen}
            aria-label={`${entry.name} (${entry.en}) 자세히 보기`}
            className={`ug-tile group flex min-w-0 scroll-mt-20 flex-col overflow-hidden rounded-xl text-left transition-shadow ${FOCUS_RING}`}
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
        >
            <Stage>{entry.preview}</Stage>
            <div className="px-3.5 pb-3.5 pt-3">
                <div className="flex items-baseline gap-1.5">
                    <span className="text-[13px] font-bold tabular-nums" style={{ color: 'var(--accent)' }}>
                        {String(no).padStart(2, '0')}
                    </span>
                    <span className="truncate text-[15px] font-bold" style={{ color: 'var(--text-primary)' }}>
                        {entry.name}
                    </span>
                </div>
                <p className="mt-0.5 truncate text-xs" style={{ color: 'var(--text-faint)' }}>
                    {entry.en}
                </p>
            </div>
        </button>
    )
})

export default Tile
