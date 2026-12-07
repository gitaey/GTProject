import type { CSSProperties, ReactNode } from 'react'
import { Inbox } from 'lucide-react'
import type { GuideEntry } from '../types'

/* ── 미리보기 조각 ── */

type Tone = 'peach' | 'blue' | 'green' | 'yellow' | 'lavender' | 'pink' | 'sky'

const TONES: Tone[] = ['peach', 'blue', 'green', 'yellow', 'lavender', 'pink', 'sky']

interface BoxProps {
    x: number
    y: number
    w: number
    h: number
    tone?: Tone
    cls?: string
    children?: ReactNode
}

/** 화면 안쪽(170×126) 기준으로 놓는 색 상자 */
function Box({ x, y, w, h, tone, cls, children }: BoxProps) {
    const style: CSSProperties = { left: x, top: y, width: w, height: h }
    const className = ['ug-l-b', tone ? `ug-bg-${tone}` : '', cls ?? ''].filter(Boolean).join(' ')
    return (
        <div className={className} style={style}>
            {children}
        </div>
    )
}

/** 회색 줄 여러 개 */
function Lines({ widths }: { widths: number[] }) {
    return (
        <>
            {widths.map((w, i) => (
                <span key={i} className="ug-line" style={{ width: `${w}%`, display: 'block' }} />
            ))}
        </>
    )
}

/* ── 용어 목록 ── */

export const LAYOUT_ENTRIES: GuideEntry[] = [
    /* ───── 나누기 ───── */
    {
        id: 'layout-holy-grail',
        group: '나누기',
        name: '홀리 그레일',
        en: 'Holy grail layout',
        aka: ['성배 레이아웃', '3단 레이아웃', 'Header-Sidebar-Main-Footer'],
        summary:
            '맨 위 머리(헤더), 왼쪽 메뉴, 가운데 본문, 오른쪽 보조 칸, 맨 아래 꼬리(푸터)로 화면을 나누는 가장 고전적인 웹 구성이에요.',
        when: '블로그·쇼핑몰·문서 사이트처럼 메뉴와 본문, 광고·추천 칸이 한 화면에 같이 있어야 할 때.',
        tip: '본문이 짧아도 푸터가 바닥에 붙게 하려면 전체 높이를 min-height: 100vh 로 잡아요.',
        code: `.page {
  display: grid;
  min-height: 100vh;
  grid-template-columns: 200px 1fr 160px;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    'header header header'
    'nav    main   aside'
    'footer footer footer';
}
.page > header { grid-area: header; }
.page > nav    { grid-area: nav; }
.page > main   { grid-area: main; }
.page > aside  { grid-area: aside; }
.page > footer { grid-area: footer; }`,
        preview: (
            <div className="ug-screen">
                <Box x={4} y={4} w={162} h={20} tone="blue" cls="ug-l-in-1">
                    헤더
                </Box>
                <Box x={4} y={28} w={36} h={72} tone="peach" cls="ug-l-in-2">
                    메뉴
                </Box>
                <Box x={44} y={28} w={82} h={72} tone="green" cls="ug-l-in-3">
                    본문
                </Box>
                <Box x={130} y={28} w={36} h={72} tone="yellow" cls="ug-l-in-4">
                    보조
                </Box>
                <Box x={4} y={104} w={162} h={18} tone="lavender" cls="ug-l-in-5">
                    푸터
                </Box>
            </div>
        ),
    },
    {
        id: 'layout-sidebar',
        group: '나누기',
        name: '사이드바 레이아웃',
        en: 'Sidebar layout',
        aka: ['좌측 메뉴 레이아웃', 'App shell', '관리자 화면 구성'],
        summary: '왼쪽에 길게 메뉴 줄(사이드바)을 세우고, 오른쪽에 위쪽 바와 내용을 놓는 구성이에요. 관리자 화면에서 가장 흔해요.',
        when: '메뉴가 많고, 어느 화면에 있든 메뉴가 늘 보여야 하는 서비스(관리자·메일·메신저).',
        tip: '화면이 좁은 휴대폰에서는 사이드바를 숨기고 햄버거 단추로 열게 해요.',
        code: `.app {
  display: grid;
  grid-template-columns: 220px 1fr;
  min-height: 100vh;
}
.sidebar { position: sticky; top: 0; height: 100vh; overflow-y: auto; }
.content { display: flex; flex-direction: column; }`,
        preview: (
            <div className="ug-screen">
                <Box x={4} y={4} w={40} h={118} tone="lavender" cls="ug-l-in-1">
                    <span className="ug-l-menu">
                        <Lines widths={[100, 70, 85, 60]} />
                    </span>
                </Box>
                <Box x={48} y={4} w={118} h={16} tone="blue" cls="ug-l-in-2">
                    상단 바
                </Box>
                <Box x={48} y={24} w={118} h={48} tone="green" cls="ug-l-in-3">
                    내용
                </Box>
                <Box x={48} y={76} w={57} h={46} tone="peach" cls="ug-l-in-4" />
                <Box x={109} y={76} w={57} h={46} tone="yellow" cls="ug-l-in-5" />
            </div>
        ),
    },
    {
        id: 'layout-split-screen',
        group: '나누기',
        name: '스플릿 스크린',
        en: 'Split screen',
        aka: ['반반 화면', '2단 분할', 'Resizable panes', 'Side by side'],
        summary: '화면을 반으로 갈라 두 내용을 나란히 보여 주는 구성이에요. 가운데 선을 끌면 한쪽을 넓히고 좁힐 수 있어요.',
        when: '변경 전·후 비교, 코드와 결과 미리보기, 로그인 화면(한쪽은 그림, 한쪽은 입력창)처럼 두 가지를 같이 봐야 할 때.',
        tip: '끌 수 있는 경계선(gutter)은 얇아도 누르기 쉽게 주변 여백까지 눌리도록 만들어요.',
        code: `.split { display: flex; height: 100vh; }
.split .left  { flex: 0 0 50%; }   /* 이 값을 바꾸면 비율이 바뀐다 */
.split .right { flex: 1; }
.gutter { width: 6px; cursor: col-resize; background: #ccc; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-l-split">
                    <div className="ug-l-pane ug-bg-blue">변경 전</div>
                    <span className="ug-l-gutter" />
                    <div className="ug-l-pane ug-bg-green">변경 후</div>
                </div>
            </div>
        ),
    },
    {
        id: 'layout-master-detail',
        group: '나누기',
        name: '마스터-디테일',
        en: 'Master-detail',
        aka: ['목록-상세', 'List-detail', 'Split view', '2패널 레이아웃'],
        summary: '왼쪽 목록에서 하나를 고르면 오른쪽에 그 내용이 자세히 나오는 구성이에요. 메일 앱이 대표적이에요.',
        when: '항목이 많고 하나씩 자주 열어 봐야 할 때. 페이지를 오가지 않아도 돼서 빨라요.',
        tip: '휴대폰처럼 좁은 화면에서는 목록 화면 → 상세 화면으로 나눠서 보여 줘요.',
        code: `.md { display: grid; grid-template-columns: 260px 1fr; height: 100vh; }
.md .list   { overflow-y: auto; border-right: 1px solid #ddd; }
.md .detail { overflow-y: auto; padding: 16px; }
.md .item[aria-selected='true'] { background: #e8f0fe; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-l-md-list">
                    <div className="ug-l-md-item">
                        <span className="ug-thumb ug-bg-peach" />
                        김하늘
                    </div>
                    <div className="ug-l-md-item">
                        <span className="ug-thumb ug-bg-blue" />
                        이도윤
                    </div>
                    <div className="ug-l-md-item">
                        <span className="ug-thumb ug-bg-green" />
                        박서연
                    </div>
                    <div className="ug-l-md-item">
                        <span className="ug-thumb ug-bg-pink" />
                        최민준
                    </div>
                </div>
                <span className="ug-l-md-hl" />
                <div className="ug-l-md-detail">
                    <span className="ug-l-md-pic" />
                    <span className="ug-title">메시지 내용</span>
                    <Lines widths={[95, 80, 88, 55]} />
                </div>
            </div>
        ),
    },
    {
        id: 'layout-collapsible-sidebar',
        group: '나누기',
        name: '접히는 사이드바',
        en: 'Collapsible sidebar',
        aka: ['Mini rail', '아이콘 레일', 'Collapsed nav', '메뉴 접기'],
        summary: '왼쪽 메뉴가 글자까지 펼쳐졌다가, 아이콘만 남는 좁은 줄(rail)로 접히는 구성이에요.',
        when: '메뉴는 늘 필요하지만 본문을 더 넓게 쓰고 싶을 때. 표·지도·편집기 같은 넓은 화면에서 좋아요.',
        tip: '접혔을 때는 아이콘 위에 마우스를 올리면 이름이 말풍선(툴팁)으로 보이게 해 주세요.',
        code: `.nav { width: 220px; overflow: hidden; transition: width .25s ease; }
.nav.is-collapsed { width: 56px; }
.nav.is-collapsed .label { opacity: 0; }
/* 단추: nav.classList.toggle('is-collapsed') */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-l-rail-wrap">
                    <div className="ug-l-rail">
                        {['홈', '검색', '알림', '설정'].map((t) => (
                            <div key={t} className="ug-l-rail-i">
                                <i />
                                <span>{t}</span>
                            </div>
                        ))}
                    </div>
                    <div className="ug-l-rail-main">
                        <div className="ug-block ug-bg-blue" style={{ height: 22 }} />
                        <div className="ug-block ug-bg-green" style={{ flex: 1 }} />
                    </div>
                </div>
            </div>
        ),
    },

    /* ───── 늘어놓기 ───── */
    {
        id: 'layout-grid',
        group: '늘어놓기',
        name: '그리드',
        en: 'Grid layout',
        aka: ['격자 배치', 'CSS Grid', '열 맞춤', 'Card grid'],
        summary: '칸을 가로세로 줄에 딱 맞춰 바둑판처럼 늘어놓는 방법이에요. 칸의 크기가 모두 같아서 가지런해요.',
        when: '상품 목록, 사진첩, 아이콘 모음처럼 똑같은 모양의 것이 많을 때.',
        tip: 'repeat(auto-fill, minmax(160px, 1fr)) 를 쓰면 화면 너비에 맞춰 열 수가 알아서 바뀌어요.',
        code: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-l-grid3">
                    {Array.from({ length: 9 }, (_, i) => (
                        <div key={i} className={`ug-bg-${TONES[i % TONES.length]} ug-l-in-${i + 1}`} />
                    ))}
                </div>
            </div>
        ),
    },
    {
        id: 'layout-bento',
        group: '늘어놓기',
        name: '벤토 그리드',
        en: 'Bento grid',
        aka: ['벤토 박스', 'Bento layout', '도시락 레이아웃', 'Modular grid'],
        summary: '도시락 칸처럼 크고 작은 네모를 빈틈없이 맞춰 넣는 배치예요. 칸마다 크기가 달라서 중요한 것이 크게 보여요.',
        when: '제품 소개 페이지에서 기능 여러 개를 한눈에 보여 줄 때. 애플 소개 페이지로 유명해졌어요.',
        tip: '칸 사이 간격과 둥근 모서리를 모두 똑같이 맞춰야 정돈되어 보여요.',
        code: `.bento {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 120px;
  gap: 12px;
}
.bento .big  { grid-column: span 2; grid-row: span 2; }
.bento .wide { grid-column: span 2; }
.bento .tall { grid-row: span 2; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-l-bento">
                    <div className="ug-l-bn-a ug-bg-blue ug-l-in-1">대표 기능</div>
                    <div className="ug-l-bn-b ug-bg-peach ug-l-in-2">빠름</div>
                    <div className="ug-l-bn-c ug-bg-green ug-l-in-3" />
                    <div className="ug-l-bn-d ug-bg-lavender ug-l-in-4">통계</div>
                    <div className="ug-l-bn-e ug-bg-yellow ug-l-in-5" />
                    <div className="ug-l-bn-f ug-bg-pink ug-l-in-6">알림</div>
                </div>
            </div>
        ),
    },
    {
        id: 'layout-masonry',
        group: '늘어놓기',
        name: '메이슨리',
        en: 'Masonry layout',
        aka: ['벽돌 쌓기', '핀터레스트 레이아웃', 'Pinterest layout', '폭포 배치', 'Waterfall'],
        summary: '높이가 제각각인 카드를 세로 줄마다 빈틈없이 쌓는 배치예요. 벽돌을 쌓듯 위쪽부터 채워 가요.',
        when: '사진·디자인 모음처럼 그림마다 비율이 다를 때. 잘라 내지 않고 원래 비율대로 보여 줘요.',
        tip: '읽는 순서가 줄(열) 단위라서 순서가 중요한 목록에는 맞지 않아요.',
        code: `.masonry {
  column-count: 3;
  column-gap: 12px;
}
.masonry .card {
  break-inside: avoid;   /* 카드가 두 줄에 걸쳐 잘리지 않게 */
  margin-bottom: 12px;
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-l-ms">
                    {[
                        [40, 24, 34],
                        [28, 44, 30],
                        [34, 30, 38],
                    ].map((heights, c) => (
                        <div key={c} className="ug-l-ms-col">
                            {heights.map((h, r) => (
                                <div
                                    key={r}
                                    className={`ug-bg-${TONES[(c * 3 + r) % TONES.length]} ug-l-drop-${r * 3 + c + 1}`}
                                    style={{ height: h }}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
    {
        id: 'layout-flex-wrap',
        group: '늘어놓기',
        name: '플렉스 줄바꿈',
        en: 'Flex wrap',
        aka: ['줄바꿈 배치', 'flex-wrap', 'Tag cloud', '칩 목록'],
        summary: '크기가 다른 조각을 한 줄에 놓다가 자리가 모자라면 자동으로 다음 줄로 내려 보내는 배치예요.',
        when: '태그·칩·필터 단추처럼 개수와 글자 길이가 매번 달라지는 것들을 늘어놓을 때.',
        tip: '조각 사이 간격은 margin 대신 gap 으로 주면 줄이 바뀌어도 간격이 일정해요.',
        code: `.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tag { padding: 4px 12px; border-radius: 999px; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-l-wrap-box">
                    {['HTML', 'CSS', 'React', 'TypeScript', 'Next', 'Grid', 'Flex', 'UI'].map((t, i) => (
                        <span key={t} className={`ug-l-chip ug-bg-${TONES[i % TONES.length]}`}>
                            {t}
                        </span>
                    ))}
                </div>
            </div>
        ),
    },
    {
        id: 'layout-responsive',
        group: '늘어놓기',
        name: '반응형 열 줄이기',
        en: 'Responsive grid',
        aka: ['반응형 레이아웃', 'Responsive layout', 'Breakpoint', '적응형 그리드'],
        summary: '화면(창)이 좁아지면 한 줄에 놓던 칸 수를 3개 → 2개 → 1개로 줄여서 항상 보기 좋게 맞추는 방법이에요.',
        when: '컴퓨터·태블릿·휴대폰에서 모두 쓰는 웹 페이지라면 거의 늘 써요.',
        tip: '숫자를 고르는 기준점을 브레이크포인트(breakpoint)라고 불러요. 보통 640·768·1024px 근처예요.',
        code: `/* 방법 1: 알아서 열 수 조절 (미디어 쿼리 필요 없음) */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
}

/* 방법 2: 기준점에서 직접 바꾸기 */
@media (max-width: 768px) {
  .cards { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 480px) {
  .cards { grid-template-columns: 1fr; }
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-l-resp">
                    {Array.from({ length: 6 }, (_, i) => (
                        <div key={i} className={`ug-bg-${TONES[i % TONES.length]}`} />
                    ))}
                </div>
            </div>
        ),
    },

    /* ───── 화면 패턴 ───── */
    {
        id: 'layout-hero',
        group: '화면 패턴',
        name: '히어로 섹션',
        en: 'Hero section',
        aka: ['히어로 배너', 'Hero banner', '메인 비주얼', 'Above the fold'],
        summary: '사이트에 들어오면 맨 먼저 보이는 큰 첫 화면이에요. 큰 제목, 짧은 설명, 행동 단추, 그림이 한 세트예요.',
        when: '랜딩 페이지·서비스 소개 첫머리에서 "이게 뭔지"와 "무엇을 하면 되는지"를 3초 안에 알려 줄 때.',
        tip: '행동 단추(CTA)는 한 개만 크게 두면 눈이 헷갈리지 않아요.',
        code: `<section class="hero">
  <div>
    <h1>한 번에 만드는 우리 가게</h1>
    <p>10분이면 첫 페이지가 완성돼요.</p>
    <a class="cta" href="/start">시작하기</a>
  </div>
  <img src="/hero.png" alt="" />
</section>

.hero { display: grid; grid-template-columns: 1fr 1fr; align-items: center; min-height: 70vh; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-l-nav">
                    <i />
                    <span className="ug-line" />
                    <span className="ug-line" />
                    <span className="ug-line" />
                </div>
                <span className="ug-l-hero-bg" />
                <Box x={14} y={34} w={90} h={30} cls="ug-l-txt ug-l-in-1">
                    <span className="ug-l-h1">
                        한 번에 만드는
                        <br />
                        우리 가게
                    </span>
                </Box>
                <Box x={14} y={68} w={80} h={10} cls="ug-l-txt ug-l-in-2">
                    <span style={{ width: '100%' }}>
                        <Lines widths={[100, 70]} />
                    </span>
                </Box>
                <Box x={14} y={90} w={50} h={20} tone="sky" cls="ug-l-in-3 ug-bg-accent">
                    <span style={{ color: '#fff' }}>시작하기</span>
                </Box>
                <Box x={108} y={32} w={48} h={80} tone="peach" cls="ug-l-in-4" />
            </div>
        ),
    },
    {
        id: 'layout-fz-pattern',
        group: '화면 패턴',
        name: 'F·Z 패턴',
        en: 'F-pattern / Z-pattern',
        aka: ['시선 흐름', 'Eye tracking pattern', '시선 동선', 'Visual hierarchy'],
        summary:
            '사람은 화면을 구석구석 읽지 않고 정해진 길로 훑어요. 글이 많은 화면은 알파벳 F 모양, 그림이 큰 화면은 Z 모양으로 눈이 움직여요.',
        when: '중요한 것(로고·제목·행동 단추)을 눈길이 지나가는 자리에 놓으려고 화면을 설계할 때.',
        tip: 'Z 패턴이면 오른쪽 아래 끝이 마지막 도착점이라, 행동 단추를 거기에 놓는 경우가 많아요.',
        code: `/* Z 패턴: 왼쪽 위 로고 → 오른쪽 위 메뉴 → 가운데 큰 그림 → 오른쪽 아래 단추 */
.page { display: grid; grid-template-rows: auto 1fr auto; }
.top    { display: flex; justify-content: space-between; }   /* 첫 가로선 */
.bottom { display: flex; justify-content: space-between; }   /* 둘째 가로선 */
/* F 패턴: 위쪽 가로로 길게 읽고, 아래로 내려가며 점점 짧게 읽는다 */`,
        preview: (
            <div className="ug-screen">
                <Box x={6} y={5} w={30} h={10} tone="blue" cls="ug-l-in-1">
                    로고
                </Box>
                <Box x={114} y={5} w={50} h={10} tone="blue" cls="ug-l-in-1">
                    메뉴
                </Box>
                <Box x={6} y={22} w={158} h={72} tone="peach" cls="ug-l-in-2">
                    큰 그림
                </Box>
                <Box x={6} y={100} w={64} h={16} tone="green" cls="ug-l-in-3">
                    설명 글
                </Box>
                <Box x={112} y={100} w={52} h={20} cls="ug-l-in-3 ug-bg-accent">
                    <span style={{ color: '#fff' }}>가입</span>
                </Box>
                <svg className="ug-l-fz-path" viewBox="0 0 170 126">
                    <polyline
                        points="12,11 142,11 18,109 136,109"
                        fill="none"
                        stroke="var(--ug-danger)"
                        strokeWidth="1.2"
                        strokeDasharray="3 3"
                        opacity="0.55"
                    />
                </svg>
                <span className="ug-l-dot" />
            </div>
        ),
    },
    {
        id: 'layout-dashboard',
        group: '화면 패턴',
        name: '대시보드',
        en: 'Dashboard',
        aka: ['현황판', 'Admin dashboard', 'KPI 화면', 'Overview'],
        summary: '숫자 카드, 그래프, 최근 목록을 한 화면에 모아 지금 상황을 한눈에 보여 주는 화면이에요. 자동차 계기판과 같아요.',
        when: '매출·방문자·할 일 같은 현황을 매일 확인해야 하는 관리자 화면이나 앱의 첫 화면.',
        tip: '가장 중요한 숫자는 왼쪽 위에 크게. 카드마다 "얼마나 늘었는지(증감)"를 같이 보여 주면 좋아요.',
        code: `.dash { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.dash .stat  { padding: 16px; border-radius: 12px; }   /* 숫자 카드 3개 */
.dash .chart { grid-column: span 2; }                  /* 그래프는 넓게 */
.dash .recent { grid-column: span 1; }                 /* 최근 목록은 좁게 */`,
        preview: (
            <div className="ug-screen">
                {[
                    { x: 4, t: 'blue' as Tone, n: '1,284', l: '방문' },
                    { x: 59, t: 'green' as Tone, n: '342', l: '주문' },
                    { x: 114, t: 'yellow' as Tone, n: '92%', l: '만족' },
                ].map((s, i) => (
                    <Box key={s.l} x={s.x} y={4} w={52} h={28} tone={s.t} cls={`ug-l-stat ug-l-in-${i + 1}`}>
                        <b>{s.n}</b>
                        <span style={{ fontSize: 6.5 }}>{s.l}</span>
                    </Box>
                ))}
                <div className="ug-l-chart ug-l-in-4">
                    <span className="ug-l-chart-t">주간 매출</span>
                    {[40, 62, 48, 80, 66].map((h, i) => (
                        <span key={i} className="ug-l-bar" style={{ height: `${h}%` }} />
                    ))}
                </div>
                <div className="ug-l-side-list ug-l-in-5">
                    <span className="ug-title" style={{ fontSize: 7.5 }}>
                        최근
                    </span>
                    <Lines widths={[90, 65, 80, 55]} />
                </div>
            </div>
        ),
    },
    {
        id: 'layout-onboarding',
        group: '화면 패턴',
        name: '온보딩',
        en: 'Onboarding',
        aka: ['첫 사용 안내', '스와이프 소개', 'Welcome screens', '위저드(단계별 안내)', 'Walkthrough'],
        summary: '앱을 처음 열었을 때 한 장씩 옆으로 넘기며 쓰는 법을 알려 주는 안내 화면이에요. 아래 점이 지금 몇 번째인지 알려 줘요.',
        when: '처음 쓰는 사람에게 핵심 기능 2~4가지만 짧게 소개하고 바로 시작하게 할 때.',
        tip: '장수는 3~4장 이하로, 오른쪽 위에 "건너뛰기"를 꼭 두어요.',
        code: `<div class="slides">
  <section>환영해요</section>
  <section>쉽게 고르세요</section>
  <section>바로 시작해요</section>
</div>

.slides {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;   /* 한 장씩 딱 멈추며 넘어간다 */
}
.slides section { flex: 0 0 100%; scroll-snap-align: start; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-l-ob-track">
                    <div className="ug-l-ob-page">
                        <span className="ug-l-ob-pic ug-bg-peach" />
                        <span className="ug-title">환영해요</span>
                        <div style={{ width: 90 }}>
                            <Lines widths={[100, 70]} />
                        </div>
                    </div>
                    <div className="ug-l-ob-page">
                        <span className="ug-l-ob-pic ug-bg-blue" />
                        <span className="ug-title">쉽게 고르세요</span>
                        <div style={{ width: 90 }}>
                            <Lines widths={[100, 60]} />
                        </div>
                    </div>
                    <div className="ug-l-ob-page">
                        <span className="ug-l-ob-pic ug-bg-green" />
                        <span className="ug-btn">시작하기</span>
                    </div>
                </div>
                <div className="ug-l-ob-dots">
                    <span className="ug-l-ob-dot" />
                    <span className="ug-l-ob-dot" />
                    <span className="ug-l-ob-dot" />
                </div>
            </div>
        ),
    },
    {
        id: 'layout-empty-state',
        group: '화면 패턴',
        name: '빈 화면',
        en: 'Empty state',
        aka: ['빈 상태', 'Zero state', 'No data', '빈 목록 안내'],
        summary: '보여 줄 것이 아직 없을 때, 빈 하얀 화면 대신 그림과 짧은 안내, 다음에 할 일 단추를 보여 주는 화면이에요.',
        when: '처음 가입한 직후, 검색 결과가 없을 때, 목록을 전부 지웠을 때.',
        tip: '"없어요"로 끝내지 말고 "새로 만들어 보세요"처럼 다음 행동을 같이 알려 주세요.',
        code: `<div class="empty">
  <svg aria-hidden="true">...</svg>
  <h3>아직 받은 메시지가 없어요</h3>
  <p>첫 메시지를 보내 볼까요?</p>
  <button>새로 만들기</button>
</div>

.empty { display: grid; place-items: center; gap: 8px; padding: 48px 16px; text-align: center; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-l-empty">
                    <span className="ug-l-empty-ico">
                        <Inbox size={20} strokeWidth={1.8} />
                    </span>
                    <span className="ug-title">아직 받은 메시지가 없어요</span>
                    <span className="ug-btn">새로 만들기</span>
                </div>
            </div>
        ),
    },
]
