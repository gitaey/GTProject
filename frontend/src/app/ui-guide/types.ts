import type { ReactNode } from 'react'

export type GuideCategory =
    | 'motion'
    | 'components'
    | 'navigation'
    | 'states'
    | 'layouts'
    | 'data'
    | 'typography'
    | 'color'
    | 'styles'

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
        groups: ['스크롤', '등장 · 전환', '반응', '로딩', '속도 · 곡선'],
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
    navigation: {
        key: 'navigation',
        href: '/ui-guide/navigation',
        label: '내비게이션',
        badge: '내비게이션',
        headline: ['길을 알려 주는 것에도', '이름이 다 달라요'],
        desc: '사용자가 지금 어디 있는지, 어디로 갈 수 있는지 알려 주는 메뉴와 이동 장치의 이름이에요.',
        groups: ['메뉴', '위치 · 이동', '찾기'],
    },
    states: {
        key: 'states',
        href: '/ui-guide/states',
        label: '상태 · 피드백',
        badge: '상태',
        headline: ['같은 버튼인데', '상태마다 모습이 달라요'],
        desc: '마우스를 올렸을 때, 눌렀을 때, 기다릴 때, 틀렸을 때 — 화면이 사용자에게 대답하는 방법의 이름이에요.',
        groups: ['요소 상태', '결과 알리기', '기다리기 · 되돌리기'],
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
    data: {
        key: 'data',
        href: '/ui-guide/data',
        label: '데이터 · 차트',
        badge: '데이터',
        headline: ['숫자를 보여 주는 방법에도', '정해진 이름이 있어요'],
        desc: '차트 · 표 · 숫자 카드처럼 데이터를 한눈에 보이게 하는 방법의 이름이에요.',
        groups: ['차트', '표', '숫자 요약', '지도 · 공간'],
    },
    typography: {
        key: 'typography',
        href: '/ui-guide/typography',
        label: '타이포그래피',
        badge: '타이포그래피',
        headline: ['같은 글자인데', '느낌이 다 달라요'],
        desc: '글꼴 종류, 글자 사이 · 줄 사이 간격, 글자 효과처럼 글을 보기 좋게 다루는 말들이에요.',
        groups: ['글꼴', '글 배치', '글자 효과'],
    },
    color: {
        key: 'color',
        href: '/ui-guide/color',
        label: '색 · 테마',
        badge: '색',
        headline: ['같은 색인데', '부르는 이름이 많아요'],
        desc: '색을 고르고 섞는 방법, 색마다 맡는 역할, 테마를 만드는 말들이에요.',
        groups: ['배색', '역할', '표현'],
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

export const CATEGORY_ORDER: GuideCategory[] = [
    'motion',
    'components',
    'navigation',
    'states',
    'layouts',
    'data',
    'typography',
    'color',
    'styles',
]
