import type { ReactNode } from 'react'
import './_styles/base.css'
import './_styles/motion.css'
import './_styles/components.css'
import './_styles/layouts.css'
import './_styles/styles.css'

interface UiGuideLayoutProps {
    children: ReactNode
}

/** 디자인 가이드 4개 페이지가 같이 쓰는 미리보기 CSS 를 한 번만 불러온다 */
export default function UiGuideLayout({ children }: UiGuideLayoutProps) {
    return children
}
