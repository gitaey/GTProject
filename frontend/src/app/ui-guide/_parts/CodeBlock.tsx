'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { FOCUS_RING } from '@/app/_dashboard/DashboardCard'

interface CodeBlockProps {
    code: string
}

/** 코드 상자: 오른쪽 위 단추로 복사한다 */
export default function CodeBlock({ code }: CodeBlockProps) {
    const [copied, setCopied] = useState(false)

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(code)
            setCopied(true)
            setTimeout(() => setCopied(false), 1500)
        } catch {
            setCopied(false)
        }
    }

    return (
        <div className="relative" style={{ borderTop: '1px solid var(--border-subtle)' }}>
            <button
                type="button"
                onClick={copy}
                className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] ${FOCUS_RING}`}
                style={{ background: 'var(--bg-hover)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}
            >
                {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                {copied ? '복사됨' : '복사'}
            </button>
            <pre
                className="overflow-x-auto px-4 py-3 pr-20 text-[12px] leading-relaxed"
                style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-geist-mono), monospace' }}
            >
                <code>{code}</code>
            </pre>
        </div>
    )
}
