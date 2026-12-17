// 홈페이지에 들어가는 글은 전부 여기 모은다.
// 연혁·실적은 기존 sisnet.kr의 연혁 그림(history.png)을 옮겨 적은 것이다 — 고칠 때는 이 파일만 고치면 된다.

export interface Site {
    name: string
    nameEn: string
    zip: string
    address: string
    lab: string
    tel: string
    email: string
    /** 본사 위치 [경도, 위도] (WGS84) */
    office: [number, number]
}

export const SITE: Site = {
    name: '(주)시스넷',
    nameEn: 'SISNET',
    zip: '61740',
    address: '광주광역시 남구 송암로 60 광주CGI센터 405호',
    lab: '세종특별자치시 나성동 767 갤러리세종프라자 712-2',
    tel: '062-719-3770',
    email: 'ryu@sisnet.kr',
    office: [126.877804, 35.110713],
}

/** 사업영역 아이콘 종류 */
export type ServiceIcon = 'engine' | 'open' | 'db' | 'auto' | 'data'

export interface Service {
    icon: ServiceIcon
    title: string
    desc: string
}

export const SERVICES: Service[] = [
    {
        icon: 'engine',
        title: '상용 GIS엔진을 이용한 시스템 개발',
        desc: '검증된 상용 GIS 엔진을 기반으로 대규모 행정 공간정보시스템을 안정적으로 구축합니다.',
    },
    {
        icon: 'open',
        title: '공개용 GIS엔진을 이용한 시스템 개발',
        desc: '오픈소스 GIS 기술로 비용 효율적이고 확장성 높은 웹 공간정보 플랫폼을 구현합니다.',
    },
    {
        icon: 'db',
        title: 'GIS DB 구축',
        desc: '농지·지적·도시 등 정밀한 공간 데이터베이스를 구축하고 지속적으로 최신화합니다.',
    },
    {
        icon: 'auto',
        title: '자동화솔루션 개발',
        desc: '도면 제작, 데이터 변환·분석 등 반복 업무를 자동화하여 업무 효율을 높입니다.',
    },
    {
        icon: 'data',
        title: '공간데이터 및 시스템 구축',
        desc: '데이터 수집부터 시스템 운영·유지관리까지 전 과정을 아우르는 통합 서비스를 제공합니다.',
    },
]

export interface HistoryItem {
    title: string
    /** 세부 내용(기존 연혁의 점 목록) */
    details?: string[]
    /** 회사 이정표(설립·인증 등) — 사업 실적과 모양을 다르게 그린다 */
    milestone?: boolean
}

export interface HistoryYear {
    year: number
    items: HistoryItem[]
}

export const HISTORY: HistoryYear[] = [
    {
        year: 2026,
        items: [
            { title: '2026~2027년 공간정보시스템 통합 유지보수(1회차)', details: ['전라남도 공간정보시스템 유지관리 및 운영지원'] },
            { title: '농산어촌지역개발 공간정보시스템 유지관리(3회차)', details: ['한국농어촌공사 RAISE 운영 및 유지관리'] },
            { title: '농업진흥지역 관리시스템 유지보수(2회차)', details: ['농업진흥지역관리시스템 운영 및 유지관리'] },
            { title: '2026년 광주광역시 도시경관기록시스템 유지보수', details: ['도시경관기록 홈페이지 및 관리시스템 유지보수', '데이터베이스 자료 현행화'] },
        ],
    },
    {
        year: 2025,
        items: [
            { title: '2025년 농업진흥지역 관리시스템 기능개발 및 DB구축용역', details: ['한국농어촌공사 농업진흥지역 DB구축 및 관리시스템 기능개발'] },
            { title: '농지상시조사분석시스템 및 농지가격·임차료 정보제공 시스템 유지관리 및 AI고도화 용역', details: ['한국농어촌공사 농지상시조사분석시스템 모바일 및 GIS시스템 기능개발'] },
            { title: '유휴(저활용) 추정농지 조사분석 및 DB구축 용역', details: ['한국농어촌공사 유휴농지 조사분석 및 DB구축'] },
            { title: '농지정보시스템 기능개발 용역', details: ['한국농어촌공사 농지정보시스템 및 농지공간포털 GIS기능개발 및 개편'] },
            { title: '2025년 빅데이터(SKT통신+매출) 구입', details: ['전남도청 SK통신 데이터 가공 및 납품'] },
            { title: '농산어촌지역개발 공간정보시스템 유지관리(2회차)', details: ['농촌지역개발사업 관리 및 공모전 운영 지원', '시스템 안정적 운영 및 이용자 활용 지원'] },
            { title: '2025년 광주광역시 공간정보시스템 통합 유지보수', details: ['광주광역시 공간정보시스템 유지관리 및 운영지원', '공간정보시스템 기능개선'] },
            { title: '2025년 광주광역시 도시경관기록시스템 유지보수', details: ['도시경관기록 홈페이지 및 관리시스템 유지보수'] },
            { title: '2024~2025년 공간정보시스템 통합 유지보수(2회차)', details: ['전라남도 공간정보시스템 H/W, 상용 S/W 유지보수', '공간정보 통합 플랫폼, 공간정보분석시스템 유지보수'] },
        ],
    },
    {
        year: 2024,
        items: [
            { title: '농산어촌지역개발 공간정보시스템 유지관리(1회차)', details: ['농산어촌지역개발 공간정보시스템 DB 구축 확대'] },
            { title: '농업진흥지역 관리시스템 기능개발 및 DB구축', details: ['농업진흥지역 관리시스템 기능개발', '농업진흥지역 관련 DB구축 및 분석자료 구축'] },
            { title: '농지상시조사분석시스템 AI도입 및 고도화 사업', details: ['지도서비스 기능개선 및 개편', '25cm급 항공영상 타일 및 보정 서비스'] },
            { title: '2024년 빅데이터(SKT통신+매출) 구입', details: ['전라남도 유니크/유동/유입/매출 데이터 구매', '데이터 가공 및 공간정보분석시스템 탑재'] },
            { title: '2024~2025년 공간정보시스템 통합 유지보수(1회차)', details: ['전라남도 공간정보시스템 H/W, 상용 S/W 유지보수'] },
            { title: '2024년 공간정보시스템 통합 유지보수', details: ['광주광역시 공간정보시스템 유지관리 및 운영지원'] },
            { title: '2024년 광주광역시 도시경관기록시스템 유지보수' },
            { title: '여수시 경관기록화 사업', details: ['여수시 경관 기록 기획/촬영', '조회 홈페이지 및 관리시스템 구축'] },
        ],
    },
    {
        year: 2023,
        items: [
            { title: '저활용추정농지 DB 구축 및 집단화분석', details: ['저활용추정농지 기초데이터 및 팜맵 GIS 분석', '진흥지역 내 농지 집단화분석'] },
            { title: '2023년 농산어촌지역개발 공간정보시스템 유지관리 용역' },
            { title: '농업진흥지역 DB 구축 및 고도화', details: ['농업진흥지역 전자도면 DB구축', '관리번호 부여 DB구축 및 프로토타입 시스템 구축'] },
            { title: '전라남도 지방도 미불용지 전수조사 용역', details: ['지방도(국가지원지방도 포함) 공간데이터 구축', '지방도별 미불용지 현황 및 통계자료 작성'] },
            { title: '2022~2023년 공간정보시스템 통합 유지보수', details: ['전라남도 공간정보시스템 H/W, 상용 S/W 유지보수'] },
            { title: '2023년 공간정보시스템 통합 유지보수', details: ['광주광역시 공간정보시스템(5종) 유지관리 및 운영지원', '스마트도시분석포털 DB 업데이트 및 서비스 운영'] },
            { title: '2023년 광주광역시 도시경관기록시스템 유지보수' },
            { title: '여수시 경관기록화 사업' },
        ],
    },
    {
        year: 2022,
        items: [
            { title: '2022년 농산어촌지역개발 공간정보시스템 유지관리', details: ['한국농어촌공사 RAISE 시스템 운영 및 유지관리'] },
            { title: '2022년 농산어촌지역개발 공간정보시스템 기능개선' },
            { title: '유휴농지 DB현행화 및 유형도면 파일 제작' },
            { title: '군 소음관리시스템 유지보수', details: ['소음관리 업무시스템 유지관리 및 기초데이터 갱신'] },
            { title: '2022~2023년 공간정보시스템 통합 유지보수' },
            { title: '광주광역시 공간정보시스템 통합 유지보수', details: ['광주광역시 공간정보시스템(5종) 유지관리 및 운영지원'] },
            { title: '광주광역시 도시경관기록시스템 유지보수' },
        ],
    },
    {
        year: 2021,
        items: [
            { title: '농산어촌지역개발 공간정보시스템 기능개선', details: ['대국민 서비스 운영 및 기능개선', '정보 현행화 및 신규 DB 확보'] },
            { title: '군 소음관리시스템 구축', details: ['소음관리 업무시스템·대국민 정보제공 홈페이지 개발', '항공영상 타일서비스'] },
            { title: '전라남도 공간정보 통합 오픈 플랫폼 구축', details: ['오픈소스 기반 웹 기반 공간정보 통합 오픈 플랫폼 개발', '드론운영관리시스템 구축'] },
            { title: '광주광역시 공간정보 통합 유지보수', details: ['스마트도시분석포털 DB 업데이트 및 웹서비스 운영'] },
        ],
    },
    {
        year: 2020,
        items: [
            { title: '광주광역시 도시경관 기록 및 관리시스템 구축', details: ['경관기록 DB구축 및 기록물 관리시스템 개발', 'VR 및 지도서비스 기반 대국민 홈페이지 개발'] },
            { title: '광주광역시 공간정보 통합 유지보수' },
            { title: '광주광역시 인식도 향상을 위한 재해정보지도 변환 용역', details: ['도엽단위 CAD파일을 활용한 재해지도 PDF파일 제작'] },
            { title: '광주광역시 토지정보전산(공간·부동산·토지) 시스템 유지보수' },
        ],
    },
    {
        year: 2019,
        items: [
            { title: '농지정보시스템과 농업경영체 및 통합지원 사업관리 시스템 연계' },
            { title: '농업진흥지역 보완·정비 세부유형도면 파일제작' },
            { title: '벤처기업 등록', milestone: true },
        ],
    },
    {
        year: 2018,
        items: [
            { title: '광주광역시 도로굴착복구 온라인시스템 고도화', details: ['대국민용 도로굴착복구 온라인시스템 구축', '굴착·포장·신규도로 공간 및 속성데이터 구축'] },
            { title: '공간정보데이터베이스 및 시스템구축 직접생산확인증명서 취득', milestone: true },
            { title: '전산업무(소프트웨어 개발) 직접생산확인증명서 취득', milestone: true },
            { title: '소프트웨어 사업자 신고', milestone: true },
            { title: '법인 설립', milestone: true },
        ],
    },
]

/** 연혁에 자주 나오는 발주처 — 실적 머리에 보여 준다 */
export const CLIENTS: string[] = ['전라남도', '광주광역시', '한국농어촌공사', '여수시']

export const TEAMS: string[] = ['경영지원팀', 'GIS 개발팀', 'SI 개발팀']

/** 실제 사업 건수(회사 이정표 제외) */
export const PROJECT_COUNT = HISTORY.reduce((n, y) => n + y.items.filter((i) => !i.milestone).length, 0)

/** 회사 이정표(설립·인증·등록) — 오래된 것부터 */
export const MILESTONES = HISTORY.flatMap((y) => y.items.filter((i) => i.milestone).map((i) => ({ year: y.year, title: i.title }))).reverse()

export const KAKAO_MAP_URL = `https://map.kakao.com/?q=${encodeURIComponent('광주CGI센터')}`

/** 글을 HTML에 넣을 때 꺾쇠 등을 바꿔 둔다 */
export const esc = (s: string): string =>
    s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch] as string)
