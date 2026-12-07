'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

/** 미리보기는 220×160 좌표로 그린다 */
const CANVAS_W = 220

interface StageProps {
    children: ReactNode
    className?: string
}

/**
 * 미리보기 무대: 220×160 으로 그린 그림을 칸 너비에 맞춰 늘리고 줄인다.
 * 화면 밖으로 나가면 data-paused 를 붙여 애니메이션을 멈춘다(CPU 아끼기).
 */
export default function Stage({ children, className }: StageProps) {
    const ref = useRef<HTMLDivElement>(null)
    const [scale, setScale] = useState(1)
    const [paused, setPaused] = useState(true)

    useEffect(() => {
        const el = ref.current
        if (!el) return

        const ro = new ResizeObserver(([entry]) => {
            const w = entry.contentRect.width
            if (w > 0) setScale(w / CANVAS_W)
        })
        ro.observe(el)

        const io = new IntersectionObserver(([entry]) => setPaused(!entry.isIntersecting), { rootMargin: '80px' })
        io.observe(el)

        return () => {
            ro.disconnect()
            io.disconnect()
        }
    }, [])

    return (
        <div ref={ref} className={`ug-stage ${className ?? ''}`} data-paused={paused ? 'true' : 'false'} aria-hidden="true">
            <div className="ug-canvas" style={{ transform: `scale(${scale})` }}>
                {children}
            </div>
        </div>
    )
}
