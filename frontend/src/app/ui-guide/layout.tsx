import type { ReactNode } from 'react'
import './_styles/base.css'
import './_styles/motion.css'
import './_styles/components.css'
import './_styles/layouts.css'
import './_styles/styles.css'
import './_styles/navigation.css'
import './_styles/states.css'
import './_styles/data.css'
import './_styles/typography.css'
import './_styles/color.css'

interface UiGuideLayoutProps {
    children: ReactNode
}

/** UI 도감 묶음 페이지들이 같이 쓰는 미리보기 CSS 를 한 번만 불러온다 */
export default function UiGuideLayout({ children }: UiGuideLayoutProps) {
    return children
}
