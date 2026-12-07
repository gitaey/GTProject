import type { ReactNode } from 'react'

export type GuideCategory = 'motion' | 'components' | 'layouts' | 'styles'

/** 갤러리 타일 하나 = 용어 하나 */
export interface GuideEntry {
    /** 영문 소문자-하이픈 (주소 #id 로도 쓴다) */
    id: string
    /** 묶음 안의 작은 갈래 (카테고리 정보의 groups 중 하나) */
    group: string
    /** 한글 이름 */
    name: string
    /** 영어 이름 */
    en: string
    /** 같은 것을 부르는 다른 이름들 */
    aka?: string[]
    /** 무엇인지 한두 문장 */
    summary: string
    /** 언제 쓰는지 */
    when: string
    /** 알아 두면 좋은 점 · 주의할 점 */
    tip?: string
    /** 복사해서 쓰는 예시 코드 (CSS · HTML · React 중 알맞은 것) */
    code: string
    /** 220×160 무대 위에서 계속 반복되는 미리보기 */
    preview: ReactNode
}

export interface GuideCategoryInfo {
    key: GuideCategory
    href: string
    /** 메뉴·머리줄에 쓰는 이름 */
    label: string
    /** 맨 위 알약 글자 ("스크롤 움직임 9가지" 의 앞부분) */
    badge: string
    /** 큰 제목 두 줄 — 둘째 줄은 강조색 */
    headline: [string, string]
    desc: string
    /** 타일을 나눠 보여 줄 갈래 (이 순서대로) */
    groups: string[]
}

export const CATEGORY_INFO: Record<GuideCategory, GuideCategoryInfo> = {
    motion: {
        key: 'motion',
        href: '/ui-guide/motion',
        label: '움직임',
        badge: '움직임',
        headline: ['같은 움직임인데', '이름이 다 달라요'],
        desc: '스크롤할 때, 화면이 바뀔 때, 누르거나 기다릴 때 생기는 움직임의 이름이에요. 타일을 누르면 설명과 코드가 나와요.',
        groups: ['스크롤', '등장 · 전환', '반응', '로딩'],
    },
    components: {
        key: 'components',
        href: '/ui-guide/components',
        label: '컴포넌트',
        badge: '컴포넌트',
        headline: ['버튼 하나에도', '부르는 이름이 있어요'],
        desc: '화면을 이루는 부품(컴포넌트)의 이름이에요. 디자이너·개발자와 같은 말로 이야기할 수 있어요.',
        groups: ['입력', '버튼 · 선택', '겹쳐 뜨는 것', '보여 주기'],
    },
    layouts: {
        key: 'layouts',
        href: '/ui-guide/layouts',
        label: '레이아웃 · 화면 패턴',
        badge: '레이아웃',
        headline: ['화면을 나누는 방법에도', '정해진 이름이 있어요'],
        desc: '요소를 어떻게 나누고 늘어놓는지, 자주 쓰는 화면 구성의 이름이에요.',
        groups: ['나누기', '늘어놓기', '화면 패턴'],
    },
    styles: {
        key: 'styles',
        href: '/ui-guide/styles',
        label: '시각 스타일',
        badge: '시각 스타일',
        headline: ['같은 카드인데', '느낌이 다 달라요'],
        desc: '유리처럼, 튀어나온 듯, 손으로 그린 듯 — 화면 분위기를 바꾸는 디자인 스타일과 효과의 이름이에요.',
        groups: ['스타일', '효과'],
    },
}

export const CATEGORY_ORDER: GuideCategory[] = ['motion', 'components', 'layouts', 'styles']
