import type { CSSProperties } from 'react'
import { ArrowUp, ChevronLeft, ChevronRight, Heart, Home, Menu, Search, User } from 'lucide-react'
import type { GuideEntry } from '../types'

/* ── 미리보기 조각 ── */

interface CursorProps {
    /** 시작 위치 (화면 밖에서 들어온다) */
    from: [number, number]
    /** 목표 위치 */
    to: [number, number]
    /** true 면 도착해서 한 번 누른다 */
    click?: boolean
}

/** 마우스 커서. 4초 한 바퀴 */
function Cursor({ from, to, click = false }: CursorProps) {
    const style = {
        '--x0': `${from[0]}px`,
        '--y0': `${from[1]}px`,
        '--x1': `${to[0]}px`,
        '--y1': `${to[1]}px`,
    } as CSSProperties
    return <span className={`ug-cursor ug-n-cur${click ? ' click' : ''}`} style={style} />
}

interface LinesProps {
    /** 줄마다 너비(%) */
    widths: number[]
}

/** 글처럼 보이는 회색 줄들 */
function Lines({ widths }: LinesProps) {
    return (
        <>
            {widths.map((w, i) => (
                <div key={i} className="ug-line" style={{ width: `${w}%` }} />
            ))}
        </>
    )
}

interface BlockProps {
    tone: 'peach' | 'blue' | 'green' | 'yellow' | 'lavender' | 'pink' | 'sky'
    height: number
}

/** 색 사각형 */
function Block({ tone, height }: BlockProps) {
    return <div className={`ug-block ug-bg-${tone}`} style={{ height }} />
}

/* ── 용어 목록 ── */

export const NAVIGATION_ENTRIES: GuideEntry[] = [
    /* ───── 메뉴 ───── */
    {
        id: 'nav-gnb',
        group: '메뉴',
        name: 'GNB (상단 전역 메뉴)',
        en: 'Global navigation bar',
        aka: ['GNB', '상단 메뉴', '메인 메뉴', 'Top navigation', 'Header nav'],
        summary:
            '사이트 맨 위에 가로로 놓인 큰 메뉴예요. 어느 페이지에 가도 늘 같은 자리에 있어서 "전역(어디서나) 메뉴"라고 불러요.',
        when: '쇼핑몰·회사 소개 사이트처럼 큰 갈래(상품, 이벤트, 고객센터)가 여러 개이고 어디서든 오가야 할 때.',
        tip: '지금 있는 페이지의 메뉴는 색이나 밑줄로 표시하고, 코드에는 aria-current="page" 를 달아 주세요. 화면을 읽어 주는 도구도 알 수 있어요.',
        code: `<nav aria-label="주 메뉴">
  <a href="/shop">상품</a>
  <a href="/event" aria-current="page">이벤트</a>
  <a href="/help">고객센터</a>
</nav>

nav a[aria-current='page'] {
  color: royalblue;
  border-bottom: 2px solid royalblue;
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-n-bar">
                    <span className="ug-n-logo" />
                    <span className="ug-n-it">상품</span>
                    <span className="ug-n-it on">이벤트</span>
                    <span className="ug-n-it">고객센터</span>
                </div>
                <div className="ug-n-body">
                    <Block tone="sky" height={46} />
                    <Lines widths={[80, 60, 70]} />
                </div>
                <Cursor from={[120, 104]} to={[62, 13]} />
            </div>
        ),
    },
    {
        id: 'nav-lnb',
        group: '메뉴',
        name: 'LNB (왼쪽 지역 메뉴)',
        en: 'Local navigation / Sidebar',
        aka: ['LNB', '사이드바', 'Side menu', 'Sidebar nav', '서브 메뉴'],
        summary:
            '화면 왼쪽에 세로로 놓인 메뉴예요. 큰 갈래(GNB)를 골랐을 때 그 안의 작은 갈래를 보여 줘서 "지역(그 구역) 메뉴"라고 해요.',
        when: '관리자 화면, 설정 화면, 문서 사이트처럼 메뉴가 많고 오래 머물며 여기저기 옮겨 다닐 때.',
        tip: '메뉴가 너무 많으면 묶음(그룹)으로 나누고, 좁은 화면에서는 햄버거 메뉴로 접어 주세요.',
        code: `<aside class="side">
  <a href="/me">내 정보</a>
  <a href="/orders" class="on">주문 내역</a>
  <a href="/likes">찜 목록</a>
</aside>

.side { width: 200px; border-right: 1px solid #e5e7eb; }
.side a.on { background: #eff6ff; border-left: 3px solid royalblue; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-n-side">
                    <span className="ug-n-side-hl" />
                    <span className="ug-n-side-it">내 정보</span>
                    <span className="ug-n-side-it">주문 내역</span>
                    <span className="ug-n-side-it">찜 목록</span>
                    <span className="ug-n-side-it">설정</span>
                </div>
                <div className="ug-n-main">
                    <div className="ug-title">내 정보</div>
                    <Block tone="blue" height={34} />
                    <Lines widths={[90, 70, 80]} />
                </div>
            </div>
        ),
    },
    {
        id: 'nav-mega-menu',
        group: '메뉴',
        name: '메가 메뉴',
        en: 'Mega menu',
        aka: ['Mega dropdown', '펼침 메뉴', '큰 드롭다운'],
        summary:
            '메뉴에 마우스를 올리면 목록이 아니라 큼직한 상자가 펼쳐져서, 작은 갈래를 여러 칸으로 한꺼번에 보여 주는 메뉴예요.',
        when: '상품 종류가 아주 많은 쇼핑몰, 서비스가 많은 큰 회사 사이트에서 한눈에 고르게 할 때.',
        tip: '마우스를 올릴 때만 열면 휴대폰·키보드 사용자는 못 열어요. 누르거나 Enter 로도 열리게 해 주세요.',
        code: `<li class="has-mega">
  <button aria-expanded="false">상품</button>
  <div class="mega">
    <div><b>의류</b><a>티셔츠</a><a>바지</a></div>
    <div><b>신발</b><a>운동화</a><a>구두</a></div>
  </div>
</li>

.mega { display: none; position: absolute; left: 0; right: 0; }
.has-mega:hover .mega,
.has-mega:focus-within .mega { display: grid; grid-template-columns: repeat(3, 1fr); }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-n-bar">
                    <span className="ug-n-logo" />
                    <span className="ug-n-it on">상품</span>
                    <span className="ug-n-it">이벤트</span>
                    <span className="ug-n-it">소개</span>
                </div>
                <div className="ug-n-body">
                    <Block tone="peach" height={50} />
                    <Lines widths={[75, 55]} />
                </div>
                <div className="ug-n-mega">
                    {['의류', '신발', '가방'].map((t) => (
                        <div key={t} className="ug-n-mega-col">
                            <b>{t}</b>
                            <span className="ug-line" style={{ width: '90%' }} />
                            <span className="ug-line" style={{ width: '70%' }} />
                            <span className="ug-line" style={{ width: '80%' }} />
                        </div>
                    ))}
                </div>
                <Cursor from={[120, 104]} to={[34, 13]} />
            </div>
        ),
    },
    {
        id: 'nav-hamburger',
        group: '메뉴',
        name: '햄버거 메뉴',
        en: 'Hamburger menu',
        aka: ['오프캔버스 메뉴', 'Off-canvas menu', '사이드 드로어 메뉴', '모바일 메뉴', '☰ 메뉴'],
        summary:
            '줄 세 개(☰) 모양 단추를 누르면 숨어 있던 메뉴판이 옆에서 밀려 나와요. 줄 세 개가 햄버거 같아서 이런 이름이에요.',
        when: '휴대폰처럼 좁은 화면에서 메뉴 전체를 보여 줄 자리가 없을 때.',
        tip: '아이콘만 있으면 못 알아보는 사람도 있어요. aria-label="메뉴" 를 달고, 열렸을 때 Esc 로 닫히게 해 주세요.',
        code: `<button aria-label="메뉴" aria-expanded="false">☰</button>
<nav class="drawer" hidden>…</nav>

.drawer {
  position: fixed; inset: 0 auto 0 0; width: 260px;
  transform: translateX(-100%);
  transition: transform .25s;
}
.drawer.open { transform: none; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-n-ham">
                    <Menu size={12} />
                    <span className="ug-title">쇼핑몰</span>
                </div>
                <div className="ug-n-body" style={{ top: 36 }}>
                    <Block tone="green" height={40} />
                    <Lines widths={[85, 60, 75]} />
                </div>
                <div className="ug-n-dim" />
                <div className="ug-n-drawer">
                    <span>홈</span>
                    <span>카테고리</span>
                    <span>이벤트</span>
                    <span>내 정보</span>
                </div>
                <Cursor from={[100, 100]} to={[10, 11]} click />
            </div>
        ),
    },
    {
        id: 'nav-bottom-tab',
        group: '메뉴',
        name: '하단 탭 바',
        en: 'Bottom navigation bar',
        aka: ['Bottom tab bar', 'Tab bar', '하단 내비게이션', '바텀 내비'],
        summary:
            '앱 화면 맨 아래에 아이콘 서너 개가 나란히 놓인 메뉴예요. 엄지손가락이 닿기 쉬워서 휴대폰 앱에서 가장 많이 써요.',
        when: '홈·검색·찜·내 정보처럼 늘 오가는 큰 화면이 3~5개일 때. 6개 이상이면 너무 빽빽해져요.',
        tip: '아이콘 아래에 글자도 함께 적어 주세요. 지금 있는 탭은 색과 표시줄로 확실히 구분해요.',
        code: `<nav class="tabbar">
  <a href="/" aria-current="page"><svg/>홈</a>
  <a href="/search"><svg/>검색</a>
  <a href="/likes"><svg/>찜</a>
  <a href="/me"><svg/>내 정보</a>
</nav>

.tabbar { position: fixed; bottom: 0; inset-inline: 0; display: flex; }
.tabbar a { flex: 1; display: grid; place-items: center; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-n-body" style={{ top: 10 }}>
                    <div className="ug-title">오늘의 추천</div>
                    <Block tone="lavender" height={44} />
                    <Lines widths={[85, 65]} />
                </div>
                <div className="ug-n-tabbar">
                    <span className="ug-n-tab on">
                        <Home size={11} />홈
                    </span>
                    <span className="ug-n-tab">
                        <Search size={11} />검색
                    </span>
                    <span className="ug-n-tab">
                        <Heart size={11} />찜
                    </span>
                    <span className="ug-n-tab">
                        <User size={11} />내 정보
                    </span>
                    <span className="ug-n-tab-ind" />
                </div>
            </div>
        ),
    },

    /* ───── 위치 · 이동 ───── */
    {
        id: 'nav-breadcrumb',
        group: '위치 · 이동',
        name: '브레드크럼',
        en: 'Breadcrumb',
        aka: ['빵 부스러기 내비', '경로 표시', 'Path', '현재 위치 표시', '헨젤과 그레텔'],
        summary:
            '"홈 > 의류 > 신발 > 운동화"처럼 지금 있는 곳까지 지나온 길을 보여 주는 줄이에요. 헨젤과 그레텔이 길에 빵 부스러기를 뿌린 이야기에서 나온 이름이에요.',
        when: '단계가 깊은 쇼핑몰, 문서, 폴더 화면에서 "내가 어디에 있지?"를 알려 주고 위 단계로 한 번에 돌아가게 할 때.',
        tip: '마지막(지금 위치)은 눌리지 않는 글자로 두고 aria-current="page" 를 달아요. 맨 앞은 집 아이콘으로 줄여도 돼요.',
        code: `<nav aria-label="현재 위치">
  <ol class="crumb">
    <li><a href="/">홈</a></li>
    <li><a href="/clothes">의류</a></li>
    <li aria-current="page">운동화</li>
  </ol>
</nav>

.crumb { display: flex; gap: 6px; list-style: none; }
.crumb li + li::before { content: '>'; margin-right: 6px; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-n-crumb">
                    <span className="ug-n-seg">
                        <Home size={9} />
                    </span>
                    <span className="ug-n-seg">
                        <ChevronRight size={8} />
                        의류
                    </span>
                    <span className="ug-n-seg">
                        <ChevronRight size={8} />
                        신발
                    </span>
                    <span className="ug-n-seg">
                        <ChevronRight size={8} />
                        운동화
                    </span>
                </div>
                <div className="ug-n-body" style={{ top: 32 }}>
                    <div className="ug-title" style={{ fontSize: 11 }}>
                        운동화
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                        <div style={{ flex: 1 }}>
                            <Block tone="peach" height={40} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <Block tone="blue" height={40} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <Block tone="green" height={40} />
                        </div>
                    </div>
                    <Lines widths={[80, 55]} />
                </div>
            </div>
        ),
    },
    {
        id: 'nav-scroll-spy',
        group: '위치 · 이동',
        name: '목차 따라가기',
        en: 'Scroll spy / Table of contents',
        aka: ['Scrollspy', 'TOC', '목차(Table of contents)', '현재 섹션 강조', 'On this page'],
        summary:
            '긴 글을 읽어 내려가면 옆의 목차에서 "지금 읽는 부분"이 저절로 표시되는 것이에요. 목차가 스크롤을 몰래 지켜보고(spy) 있어서 이런 이름이에요.',
        when: '문서·설명서·긴 블로그 글처럼 한 페이지가 길고 여러 제목으로 나뉠 때.',
        tip: '제목마다 id 를 달아 두면 목차 항목을 눌러 그 자리로 갈 수도 있어요(앵커 링크). 감시는 IntersectionObserver 로 해요.',
        code: `const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return
    toc.querySelectorAll('a').forEach((a) => a.classList.remove('on'))
    toc.querySelector(\`a[href="#\${e.target.id}"]\`)?.classList.add('on')
  })
}, { rootMargin: '0px 0px -70% 0px' }) // 화면 위쪽 30% 에 닿으면

document.querySelectorAll('h2[id]').forEach((h) => io.observe(h))`,
        preview: (
            <div className="ug-screen">
                <div className="ug-n-toc">
                    <span className="ug-n-toc-mark" />
                    <div className="ug-n-toc-it">개요</div>
                    <div className="ug-n-toc-it">사용법</div>
                    <div className="ug-n-toc-it">주의</div>
                </div>
                <div className="ug-n-spy-view">
                    <div className="ug-n-spy-track">
                        {['개요', '사용법', '주의', ''].map((t, i) => (
                            <div key={i} className="ug-n-spy-sec">
                                {t && <div className="ug-title">{t}</div>}
                                <Lines widths={[95, 80, 88, 60]} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'nav-anchor-link',
        group: '위치 · 이동',
        name: '앵커 링크',
        en: 'Anchor link / Jump link',
        aka: ['페이지 내 이동', 'In-page link', '해시 링크', 'Fragment link', '#id 링크'],
        summary:
            '다른 페이지로 가는 게 아니라 같은 페이지 안의 다른 자리로 휙 점프하는 링크예요. 배가 닻(anchor)을 내린 곳으로 이동한다고 생각하면 쉬워요.',
        when: '한 페이지에 소개·가격·문의가 모두 담긴 랜딩 페이지, "목차에서 해당 부분으로 이동"이 필요할 때.',
        tip: 'html { scroll-behavior: smooth } 를 넣으면 순간 이동이 아니라 부드럽게 미끄러져요. 위에 고정 메뉴가 있으면 scroll-margin-top 으로 가려지는 것을 막아요.',
        code: `<a href="#price">가격</a>

<section id="price">…</section>

html { scroll-behavior: smooth; }
section { scroll-margin-top: 64px; } /* 고정 헤더만큼 비워 두기 */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-n-bar">
                    <span className="ug-n-it">소개</span>
                    <span className="ug-n-it on">가격</span>
                    <span className="ug-n-it">문의</span>
                </div>
                <div className="ug-n-anc-view">
                    <div className="ug-n-anc-track">
                        <div className="ug-n-anc-sec ug-bg-peach">
                            <span className="ug-title">소개</span>
                            <Lines widths={[80, 60]} />
                        </div>
                        <div className="ug-n-anc-sec ug-bg-blue">
                            <span className="ug-title">가격</span>
                            <Lines widths={[75, 55]} />
                        </div>
                        <div className="ug-n-anc-sec ug-bg-green">
                            <span className="ug-title">문의</span>
                            <Lines widths={[85, 50]} />
                        </div>
                        <div className="ug-n-anc-sec ug-bg-lavender" />
                    </div>
                </div>
                <Cursor from={[120, 104]} to={[36, 13]} click />
            </div>
        ),
    },
    {
        id: 'nav-back-to-top',
        group: '위치 · 이동',
        name: '맨 위로 가기 단추',
        en: 'Back to top button',
        aka: ['Scroll to top', 'Go to top', 'TOP 버튼', '탑 버튼'],
        summary:
            '아래로 한참 내려가면 구석에 나타나서, 누르면 한 번에 맨 위로 올려 주는 동그란 단추예요. 맨 위에 있을 땐 필요 없으니 숨어 있어요.',
        when: '목록·글이 길어서 위로 올라오려면 스크롤을 많이 해야 하는 페이지.',
        tip: '스크롤 위치가 300px 쯤 되면 보이게 하세요. 단추에는 aria-label="맨 위로" 를 달아 주세요.',
        code: `<button id="top" aria-label="맨 위로" hidden>↑</button>

window.addEventListener('scroll', () => {
  top.hidden = window.scrollY < 300
})
top.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' })`,
        preview: (
            <div className="ug-screen">
                <div className="ug-n-top-track">
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="ug-row">
                            <span className={`ug-thumb ug-bg-${['peach', 'blue', 'green', 'pink', 'lavender', 'yellow'][i]}`} />
                            <span className="ug-row-text">
                                <span className="ug-title">{`글 ${i + 1}`}</span>
                                <span className="ug-line" />
                            </span>
                        </div>
                    ))}
                </div>
                <span className="ug-n-top-btn">
                    <ArrowUp size={11} />
                </span>
                <span className="ug-cursor ug-n-top-cur" />
            </div>
        ),
    },
    {
        id: 'nav-prev-next',
        group: '위치 · 이동',
        name: '이전 · 다음 글',
        en: 'Previous / Next navigation',
        aka: ['Prev / Next', '이전글 다음글', 'Pager', '뒤로 · 앞으로', 'Back / Forward'],
        summary:
            '글 아래쪽에 "이전 글" "다음 글" 카드를 두어서 목록으로 돌아가지 않고 차례대로 넘겨 읽게 하는 장치예요. 책장을 한 장씩 넘기는 것과 같아요.',
        when: '블로그, 뉴스, 튜토리얼처럼 차례가 있는 글을 이어서 읽게 하고 싶을 때.',
        tip: '"뒤로 가기(←)"는 브라우저가 기억한 직전 화면으로 가는 것이라 이전 글과는 달라요. 둘을 섞어 쓰지 마세요.',
        code: `<nav class="pn" aria-label="이전·다음 글">
  <a href="/post/11" rel="prev">← 이전 글</a>
  <a href="/post/13" rel="next">다음 글 →</a>
</nav>

.pn { display: flex; justify-content: space-between; }
.pn a { padding: 12px; border: 1px solid #ddd; border-radius: 8px; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-n-pn-stage">
                    <div className="ug-n-pn-page ug-n-pn-a">
                        <span className="ug-title">12. 첫 글</span>
                        <Block tone="peach" height={26} />
                        <Lines widths={[90, 60]} />
                    </div>
                    <div className="ug-n-pn-page ug-n-pn-b">
                        <span className="ug-title">13. 다음 글</span>
                        <Block tone="blue" height={26} />
                        <Lines widths={[80, 70]} />
                    </div>
                </div>
                <div className="ug-n-pn-row">
                    <span className="ug-n-pn-card">
                        <ChevronLeft size={9} />
                        이전 글
                    </span>
                    <span className="ug-n-pn-card next">
                        다음 글
                        <ChevronRight size={9} />
                    </span>
                </div>
                <Cursor from={[120, 116]} to={[128, 100]} click />
            </div>
        ),
    },
    {
        id: 'nav-skip-link',
        group: '위치 · 이동',
        name: '스킵 링크',
        en: 'Skip link',
        aka: ['본문 바로가기', 'Skip to content', 'Skip navigation', '건너뛰기 링크'],
        summary:
            '키보드로 Tab 을 눌렀을 때 맨 먼저 나타나서 "메뉴는 건너뛰고 본문으로 갈래요" 하고 한 번에 이동시켜 주는 링크예요. 평소에는 숨어 있어요.',
        when: '모든 페이지 맨 앞. 키보드·화면 읽기 도구를 쓰는 사람이 매번 메뉴 수십 개를 Tab 으로 지나가지 않게 해 줘요.',
        tip: 'display: none 으로 숨기면 Tab 이 닿지 않아요. 화면 밖으로 밀어 두었다가 포커스를 받으면 보이게 하세요. 공공기관 웹 접근성 지침에서도 요구하는 항목이에요.',
        code: `<a class="skip" href="#main">본문 바로가기</a>
<header>…메뉴…</header>
<main id="main" tabindex="-1">…</main>

.skip { position: absolute; top: -40px; left: 8px; }
.skip:focus { top: 8px; } /* Tab 으로 포커스가 오면 나타남 */`,
        preview: (
            <div className="ug-screen">
                <span className="ug-n-skip">본문 바로가기</span>
                <div className="ug-n-bar low">
                    <span className="ug-n-logo" />
                    <span className="ug-line" style={{ width: 20 }} />
                    <span className="ug-line" style={{ width: 20 }} />
                    <span className="ug-line" style={{ width: 20 }} />
                </div>
                <div className="ug-n-skip-main">
                    <span className="ug-title">본문</span>
                    <Lines widths={[90, 70, 80]} />
                </div>
                <span className="ug-n-key ug-n-skip-key">Tab</span>
            </div>
        ),
    },

    /* ───── 찾기 ───── */
    {
        id: 'nav-search-suggest',
        group: '찾기',
        name: '검색 자동 제안',
        en: 'Search suggestions',
        aka: ['자동완성', 'Autocomplete', 'Typeahead', 'Search-as-you-type', '추천 검색어'],
        summary:
            '검색창에 글자를 치는 순간 아래에 "이런 걸 찾으세요?" 하고 후보를 보여 주는 것이에요. 끝까지 다 치지 않아도 고를 수 있어요.',
        when: '상품·지역·사람 이름처럼 검색어가 정해져 있고, 오타를 줄이거나 입력을 빨리 끝내게 하고 싶을 때.',
        tip: '글자를 칠 때마다 서버에 묻지 말고 0.2~0.3초 기다렸다가(디바운스) 한 번만 물어요. 위·아래 방향키와 Enter 로도 고를 수 있어야 해요.',
        code: `<input role="combobox" aria-expanded="true" aria-controls="list" />
<ul id="list" role="listbox">
  <li role="option"><b>신발</b> 정리함</li>
  <li role="option"><b>신발</b> 건조기</li>
</ul>

let t
input.oninput = (e) => {
  clearTimeout(t)
  t = setTimeout(() => fetchSuggest(e.target.value), 250) // 디바운스
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-n-sbox">
                    <Search size={10} />
                    <span className="ug-n-typed">신발</span>
                    <span className="ug-n-caret" />
                </div>
                <div className="ug-n-sug">
                    <div className="ug-n-sug-row hl">
                        <b>신발</b> 정리함
                    </div>
                    <div className="ug-n-sug-row">
                        <b>신발</b> 건조기
                    </div>
                    <div className="ug-n-sug-row">
                        <b>신발</b> 깔창
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'nav-command-palette',
        group: '찾기',
        name: '커맨드 팔레트',
        en: 'Command palette',
        aka: ['Ctrl+K', '⌘K', 'Quick switcher', 'Command menu', '빠른 실행', 'Spotlight'],
        summary:
            'Ctrl+K 를 누르면 화면 가운데에 검색창이 떠서, 메뉴를 찾아다니지 않고 "설정" 같은 글자만 쳐서 곧바로 기능을 실행하는 창이에요.',
        when: '기능이 아주 많은 개발 도구·관리자 화면·메모 앱에서 키보드를 많이 쓰는 사람을 위해.',
        tip: '마우스 없이도 쓰게 방향키·Enter·Esc 를 지원하고, 어떤 키로 열리는지 화면 어딘가에 적어 주세요. 최근에 쓴 명령을 위쪽에 두면 편해요.',
        code: `document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault() // 브라우저 기본 동작 막기
    setOpen(true)
  }
})

const shown = commands.filter((c) =>
  c.label.includes(query)) // 글자를 칠수록 목록이 줄어든다`,
        preview: (
            <div className="ug-screen">
                <div className="ug-n-cp-page">
                    <div className="ug-title">문서 목록</div>
                    <Lines widths={[80, 60, 90, 50]} />
                </div>
                <div className="ug-n-cp-dim" />
                <div className="ug-n-cp-box">
                    <div className="ug-n-cp-in">
                        <Search size={9} />
                        <span className="ug-n-cp-ph">무엇을 할까요?</span>
                        <span className="ug-n-cp-q">설정</span>
                    </div>
                    <div className="ug-n-cp-r out">새 글 쓰기</div>
                    <div className="ug-n-cp-r keep">설정 열기</div>
                    <div className="ug-n-cp-r out">다크 모드</div>
                    <div className="ug-n-cp-r out">로그아웃</div>
                </div>
                <div className="ug-n-cp-keys">
                    <span className="ug-n-key">Ctrl</span>
                    <span className="ug-n-key">K</span>
                </div>
            </div>
        ),
    },
    {
        id: 'nav-filter-bar',
        group: '찾기',
        name: '필터 바 · 패싯 필터',
        en: 'Filter bar / Faceted filter',
        aka: ['Facets', '패싯 검색', '조건 필터', 'Filter chips', '필터 칩', '정렬 · 필터'],
        summary:
            '목록 위에 "신발", "가방" 같은 조건을 늘어놓고 누르면 맞는 것만 남기는 장치예요. 조건을 여러 개 겹쳐 쓸 수 있는 것을 패싯(facet, 면) 필터라고 해요.',
        when: '쇼핑몰·숙소·채용 목록처럼 항목이 많고 가격·종류·색 등 기준이 여러 개일 때.',
        tip: '고른 조건이 무엇인지, 결과가 몇 개인지를 꼭 보여 주세요. 결과가 0개가 되면 "조건 풀기" 단추를 같이 두는 것이 좋아요.',
        code: `const [kind, setKind] = useState<string | null>(null)

const shown = items.filter((i) => !kind || i.kind === kind)

<button aria-pressed={kind === '신발'} onClick={() => setKind('신발')}>
  신발
</button>
<span>{shown.length}개</span>`,
        preview: (
            <div className="ug-screen">
                <div className="ug-n-fbar">
                    <span className="ug-n-chip sel">신발</span>
                    <span className="ug-n-chip">가방</span>
                    <span className="ug-n-chip">모자</span>
                    <span className="ug-n-count">
                        <span className="all">24개</span>
                        <span className="some">8개</span>
                    </span>
                </div>
                <div className="ug-n-grid">
                    <Block tone="peach" height={40} />
                    <div className="ug-block ug-bg-blue out" />
                    <Block tone="peach" height={40} />
                    <div className="ug-block ug-bg-green out" />
                    <Block tone="peach" height={40} />
                    <div className="ug-block ug-bg-lavender out" />
                </div>
                <Cursor from={[110, 104]} to={[16, 15]} click />
            </div>
        ),
    },
]
