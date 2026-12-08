import type { CSSProperties } from 'react'
import { ChevronDown, Heart, Loader2, RefreshCw, Shirt } from 'lucide-react'
import type { GuideEntry } from '../types'

/* ── 미리보기 조각 ── */

type Tone = 'peach' | 'blue' | 'green' | 'yellow' | 'lavender' | 'pink'

interface RowProps {
    tone: Tone
    label: string
}

/** 목록 한 줄: 색 사각형 + 이름 + 회색 줄 */
function Row({ tone, label }: RowProps) {
    return (
        <div className="ug-row">
            <span className={`ug-thumb ug-bg-${tone}`} />
            <span className="ug-row-text">
                <span className="ug-title">{label}</span>
                <span className="ug-line" />
            </span>
        </div>
    )
}

const SHOP_ROWS: RowProps[] = [
    { tone: 'peach', label: '캠핑 의자' },
    { tone: 'blue', label: '원목 책상' },
    { tone: 'green', label: '자전거 헬멧' },
    { tone: 'pink', label: '가습기' },
    { tone: 'lavender', label: '패딩 조끼' },
    { tone: 'yellow', label: '전기 포트' },
    { tone: 'blue', label: '카메라' },
]

interface TextLinesProps {
    /** 줄마다 너비(%) */
    widths: number[]
}

/** 글 본문처럼 보이는 회색 줄들 */
function TextLines({ widths }: TextLinesProps) {
    return (
        <>
            {widths.map((w, i) => (
                <div key={i} className="ug-line" style={{ width: `${w}%` }} />
            ))}
        </>
    )
}

const cursor = (cls: string) => <span className={`ug-cursor ${cls}`} />

interface ConfettiPiece {
    tone: string
    x: number
    y: number
    r: number
}

/** 꽃가루 조각: 가운데에서 터져 나가는 끝 위치(x, y)와 회전(r) */
const CONFETTI: ConfettiPiece[] = [
    { tone: 'ug-bg-peach', x: -60, y: -34, r: 120 },
    { tone: 'ug-bg-accent', x: -36, y: -50, r: -80 },
    { tone: 'ug-bg-yellow', x: -12, y: -42, r: 200 },
    { tone: 'ug-bg-pink', x: 16, y: -52, r: 60 },
    { tone: 'ug-bg-green', x: 40, y: -38, r: -140 },
    { tone: 'ug-bg-lavender', x: 62, y: -22, r: 90 },
    { tone: 'ug-bg-accent', x: -56, y: -6, r: 40 },
    { tone: 'ug-bg-sky', x: 58, y: 0, r: -60 },
    { tone: 'ug-bg-yellow', x: -30, y: -20, r: 160 },
    { tone: 'ug-bg-pink', x: 30, y: -18, r: -20 },
]

/* ── 용어 목록 ── */

export const MOTION_ENTRIES: GuideEntry[] = [
    /* ───── 스크롤 ───── */
    {
        id: 'fade-up',
        group: '스크롤',
        name: '페이드 업',
        en: 'Fade up',
        aka: ['Fade in up', '스크롤 등장', 'Reveal on scroll'],
        summary: '내용이 아래에서 살짝 올라오면서 흐릿하던 것이 또렷해지는 움직임이에요. 스크롤해서 화면에 들어올 때 많이 써요.',
        when: '소개 페이지·랜딩 페이지에서 단락이 하나씩 나타나게 할 때. 눈이 자연스럽게 새 내용으로 가요.',
        tip: '움직이는 거리는 10~30px, 시간은 0.3~0.6초면 충분해요. 너무 크고 느리면 답답해 보여요.',
        code: `.fade-up {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity .5s ease-out, transform .5s ease-out;
}
.fade-up.is-visible { opacity: 1; transform: none; }

/* 화면에 들어오면 is-visible 붙이기 */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => e.isIntersecting && e.target.classList.add('is-visible'))
}, { threshold: 0.2 })
document.querySelectorAll('.fade-up').forEach((el) => io.observe(el))`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-pad ug-m-fadeup">
                    <div className="ug-title">이번 주 추천</div>
                    {SHOP_ROWS.slice(0, 3).map((r) => (
                        <Row key={r.label} {...r} />
                    ))}
                </div>
            </div>
        ),
    },
    {
        id: 'parallax',
        group: '스크롤',
        name: '패럴랙스',
        en: 'Parallax',
        aka: ['시차 스크롤', 'Parallax scrolling'],
        summary: '뒤 배경은 천천히, 앞 내용은 빠르게 움직여서 깊이감(입체감)이 생기는 효과예요. 기차 창밖의 먼 산이 천천히 지나가는 것과 같아요.',
        when: '여행·브랜드 소개처럼 분위기를 보여 주는 첫 화면(히어로)에서.',
        tip: '글을 읽어야 하는 화면에서는 어지러울 수 있어요. 배경에만 약하게 쓰는 게 좋아요.',
        code: `/* 배경은 스크롤의 30% 만큼만 움직인다 */
window.addEventListener('scroll', () => {
  const y = window.scrollY
  bg.style.transform = \`translateY(\${y * 0.3}px)\`
})

/* CSS 만으로: 스크롤 기반 애니메이션 (최신 브라우저) */
.bg {
  animation: drift linear both;
  animation-timeline: scroll();
}
@keyframes drift { to { transform: translateY(120px); } }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-px-bg ug-bg-sky">
                    <span className="ug-m-px-sun" />
                </div>
                <div className="ug-m-px-card">
                    <div className="ug-title">제주 3박 4일</div>
                    <TextLines widths={[90, 70, 80]} />
                </div>
            </div>
        ),
    },
    {
        id: 'sticky-header',
        group: '스크롤',
        name: '스티키 헤더',
        en: 'Sticky header',
        aka: ['고정 헤더', 'Fixed header', 'position: sticky'],
        summary: '목록은 스크롤로 올라가도 맨 위 머리줄은 그 자리에 붙어 있는 것이에요. 끈끈이(sticky)처럼 붙어 있어서 이런 이름이에요.',
        when: '표의 제목 줄, 쇼핑몰 상단 메뉴, 남은 시간처럼 늘 보여야 하는 정보.',
        tip: 'sticky 는 부모 상자 안에서만 붙어 있어요. 부모에 overflow: hidden 이 있으면 안 붙으니 주의해요.',
        code: `.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: white; /* 배경이 없으면 아래 글자가 비쳐 보여요 */
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-sticky-head">
                    <span className="ug-title">오늘의 특가</span>
                    <b>12:30:15</b>
                </div>
                <div className="ug-m-sticky-track">
                    {SHOP_ROWS.slice(3).concat(SHOP_ROWS.slice(0, 2)).map((r) => (
                        <Row key={r.label} {...r} />
                    ))}
                </div>
            </div>
        ),
    },
    {
        id: 'horizontal-scroll',
        group: '스크롤',
        name: '가로 스크롤',
        en: 'Horizontal scroll',
        aka: ['캐러셀', 'Carousel', '슬라이더', 'Scroll snap'],
        summary: '옆으로 넘기는 목록이에요. 한 장씩 딱 맞춰 멈추게 하면 "스크롤 스냅", 자동으로 넘어가면 "캐러셀"이라고도 불러요.',
        when: '추천 상품·숙소처럼 같은 모양의 카드를 많이 보여 줘야 하는데 세로 공간은 아끼고 싶을 때.',
        tip: '다음 카드가 조금 잘려 보이게 두면 "옆에 더 있다"는 걸 말없이 알려 줄 수 있어요.',
        code: `.track {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x mandatory; /* 한 장씩 멈춤 */
}
.track > .card {
  flex: 0 0 80%;
  scroll-snap-align: start;
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-title" style={{ position: 'absolute', left: 10, top: 9 }}>
                    추천 숙소
                </div>
                <div className="ug-m-hs-track">
                    <div className="ug-m-hs-card ug-bg-blue">성산</div>
                    <div className="ug-m-hs-card ug-bg-green">중문</div>
                    <div className="ug-m-hs-card ug-bg-peach">애월</div>
                    <div className="ug-m-hs-card ug-bg-lavender">표선</div>
                </div>
                <div className="ug-m-hs-dots">
                    <i />
                    <i />
                    <i />
                    <span className="ug-m-hs-dot" />
                </div>
            </div>
        ),
    },
    {
        id: 'scale-in',
        group: '스크롤',
        name: '스케일 인',
        en: 'Scale in',
        aka: ['Zoom in', '확대 등장', 'Pop in'],
        summary: '작게 있던 것이 원래 크기로 커지면서 나타나는 움직임이에요. 페이드 업보다 더 "짠!" 하는 느낌이 나요.',
        when: '큰 사진·새 상품처럼 눈길을 끌어야 하는 것. 팝업 창이 뜰 때도 자주 써요.',
        tip: '0에서 시작하지 말고 0.8~0.95 에서 시작해야 자연스러워요.',
        code: `.scale-in {
  animation: scale-in .4s cubic-bezier(.2, .8, .2, 1) both;
}
@keyframes scale-in {
  from { opacity: 0; transform: scale(.85); }
  to   { opacity: 1; transform: scale(1); }
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-pad">
                    <div className="ug-title">새 컬렉션</div>
                    <div className="ug-m-scale">
                        <Shirt size={34} strokeWidth={1.5} />
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'text-reveal',
        group: '스크롤',
        name: '텍스트 리빌',
        en: 'Text reveal',
        aka: ['Text highlight on scroll', '글자 채우기'],
        summary: '흐린 회색 글자가 스크롤(또는 시간)에 따라 왼쪽부터 진하게 채워지는 효과예요. 마치 형광펜으로 따라 읽는 것 같아요.',
        when: '브랜드 문구·한 줄 메시지를 천천히 읽히게 하고 싶을 때.',
        tip: '긴 글에는 쓰지 마세요. 한두 문장짜리 짧은 문구에 어울려요.',
        code: `.reveal {
  background: linear-gradient(90deg, #111 50%, #ccc 50%);
  background-size: 200% 100%;
  background-position: 100% 0;     /* 처음엔 회색 */
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  transition: background-position 1.2s linear;
}
.reveal.is-visible { background-position: 0 0; } /* 진하게 */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-pad ug-m-reveal" style={{ justifyContent: 'center' }}>
                    <p>좋은 화면은 눈에 띄지 않아요</p>
                    <p>없어졌을 때 비로소 보이죠</p>
                </div>
            </div>
        ),
    },
    {
        id: 'stagger',
        group: '스크롤',
        name: '스태거',
        en: 'Stagger',
        aka: ['순차 등장', 'Cascade', '시차 애니메이션'],
        summary: '여러 개가 한꺼번에 나오지 않고 조금씩 시간 차를 두고 차례로 나오는 것이에요. 도미노처럼 이어져요.',
        when: '카드 목록·사진 그리드·메뉴 항목처럼 같은 것이 여러 개 있을 때.',
        tip: '한 칸에 0.03~0.08초 차이면 충분해요. 개수가 많으면 앞의 몇 개만 시차를 줘요.',
        code: `.item {
  animation: pop .4s ease-out both;
  animation-delay: calc(var(--i) * 60ms); /* 순서마다 늦게 */
}
@keyframes pop {
  from { opacity: 0; transform: translateY(10px); }
}

/* <div class="item" style="--i: 0">, --i: 1, --i: 2 ... */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-stagger">
                    {(['peach', 'blue', 'green', 'yellow', 'lavender', 'pink'] as Tone[]).map((t) => (
                        <div key={t} className={`ug-bg-${t}`}>
                            <span className="ug-line" />
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
    {
        id: 'scroll-progress',
        group: '스크롤',
        name: '진행 바',
        en: 'Scroll progress bar',
        aka: ['읽기 진행 표시', 'Reading progress'],
        summary: '글을 얼마나 읽었는지 화면 맨 위 막대가 차오르며 알려 주는 것이에요.',
        when: '블로그·뉴스처럼 긴 글. 남은 양이 보이면 끝까지 읽기 쉬워요.',
        code: `.progress {
  position: fixed; top: 0; left: 0;
  height: 3px; width: 100%;
  background: orange;
  transform-origin: 0 50%;
  animation: grow linear both;
  animation-timeline: scroll(); /* 스크롤한 만큼 진행 */
}
@keyframes grow { from { transform: scaleX(0); } }`,
        preview: (
            <div className="ug-screen">
                <span className="ug-m-progress" />
                <div className="ug-m-progress-track">
                    <div className="ug-title">글 제목</div>
                    <TextLines widths={[95, 88, 92, 60, 94, 85, 90, 70, 93, 80, 88, 55, 92, 86]} />
                </div>
            </div>
        ),
    },
    {
        id: 'infinite-scroll',
        group: '스크롤',
        name: '무한 스크롤',
        en: 'Infinite scroll',
        aka: ['끝없는 스크롤', 'Endless scroll', '더 불러오기'],
        summary: '목록 끝에 닿으면 다음 내용을 자동으로 불러와 이어 붙여서, 끝없이 내려가는 것처럼 보이게 해요.',
        when: 'SNS 피드·쇼핑 목록처럼 둘러보는 화면. 원하는 것을 찾아가는 화면이라면 "페이지 나누기"가 더 나아요.',
        tip: '맨 아래 정보(회사 주소 등)에 영영 닿을 수 없게 되니, 바닥 정보가 중요한 화면에는 "더 보기" 단추를 써요.',
        code: `const sentinel = document.querySelector('#list-end') // 목록 끝 표시
const io = new IntersectionObserver(async ([e]) => {
  if (!e.isIntersecting || loading) return
  loading = true
  const next = await fetch(\`/api/items?page=\${++page}\`).then((r) => r.json())
  appendItems(next)
  loading = false
})
io.observe(sentinel)`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-inf-track">
                    {[...SHOP_ROWS.slice(4, 7), ...SHOP_ROWS.slice(4, 7)].map((r, i) => (
                        <Row key={i} {...r} />
                    ))}
                </div>
                <div className="ug-m-inf-more">
                    <Loader2 size={9} className="ug-m-spin" />
                    불러오는 중
                </div>
            </div>
        ),
    },
    {
        id: 'scroll-snap',
        group: '스크롤',
        name: '풀페이지 스냅',
        en: 'Full-page scroll snap',
        aka: ['원페이지 스크롤', 'fullPage', 'Section snap'],
        summary: '한 번 스크롤하면 한 화면(섹션)씩 딱딱 넘어가 멈추는 방식이에요. 발표 슬라이드를 넘기는 느낌이에요.',
        when: '제품 소개·이벤트 페이지처럼 화면 하나하나가 한 장의 그림인 곳.',
        tip: '긴 글이 들어간 섹션에 쓰면 중간을 읽기 전에 넘어가 버려요. 섹션 내용이 화면 하나에 다 들어갈 때만 써요.',
        code: `html { scroll-snap-type: y mandatory; }
section {
  height: 100vh;
  scroll-snap-align: start;
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-snap-track">
                    <div className="ug-bg-blue">
                        <div className="ug-title">하나. 가볍게</div>
                        <div className="ug-line strong" style={{ width: '60%' }} />
                    </div>
                    <div className="ug-bg-peach">
                        <div className="ug-title">둘. 빠르게</div>
                        <div className="ug-line strong" style={{ width: '50%' }} />
                    </div>
                    <div className="ug-bg-green">
                        <div className="ug-title">셋. 오래</div>
                        <div className="ug-line strong" style={{ width: '55%' }} />
                    </div>
                </div>
                <div className="ug-m-snap-dots">
                    <i />
                    <i />
                    <i />
                    <span className="ug-m-snap-dot" />
                </div>
            </div>
        ),
    },
    {
        id: 'hide-on-scroll',
        group: '스크롤',
        name: '숨는 헤더',
        en: 'Hide on scroll',
        aka: ['Auto-hide header', 'Headroom', '스마트 헤더'],
        summary: '아래로 스크롤하면 위 메뉴가 쏙 숨어서 내용이 넓게 보이고, 위로 조금만 올리면 다시 나타나요.',
        when: '휴대폰처럼 화면이 좁은데 메뉴도 필요할 때.',
        code: `let lastY = 0
window.addEventListener('scroll', () => {
  const y = window.scrollY
  header.classList.toggle('hidden', y > lastY && y > 60) // 내리는 중이면 숨김
  lastY = y
})

.header { position: sticky; top: 0; transition: transform .25s; }
.header.hidden { transform: translateY(-100%); }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-hide-head">
                    <span className="ug-title">매거진</span>
                    <span className="ug-line" style={{ width: 24 }} />
                </div>
                <div className="ug-m-hide-track">
                    <div className="ug-block ug-bg-lavender" style={{ height: 40 }} />
                    <TextLines widths={[90, 80, 95, 70, 85, 92, 60, 88, 75, 90]} />
                </div>
            </div>
        ),
    },
    {
        id: 'count-up',
        group: '스크롤',
        name: '카운트 업',
        en: 'Count up',
        aka: ['숫자 올라가기', 'Number ticker', 'Odometer'],
        summary: '숫자가 0부터 목표 값까지 촤라락 올라가는 효과예요. 숫자가 크다는 느낌을 줄 수 있어요.',
        when: '대시보드 통계, 소개 페이지의 "누적 이용자 10만 명" 같은 숫자.',
        tip: '1초 안팎으로 끝내고, 끝날 무렵 천천히 멈추게(ease-out) 하면 보기 좋아요.',
        code: `function countUp(el, to, ms = 1000) {
  const start = performance.now()
  const tick = (now) => {
    const t = Math.min((now - start) / ms, 1)
    const eased = 1 - Math.pow(1 - t, 3) // 끝에서 천천히
    el.textContent = Math.round(to * eased).toLocaleString()
    if (t < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-pad">
                    <div style={{ fontSize: 8, color: 'var(--ug-text-soft)' }}>오늘 방문자</div>
                    <div className="ug-m-count-num" />
                    <div className="ug-m-count-bars">
                        {[45, 70, 55, 85, 65, 100].map((h, i) => (
                            <i key={i} style={{ height: `${h}%` }} />
                        ))}
                    </div>
                </div>
            </div>
        ),
    },

    /* ───── 등장 · 전환 ───── */
    {
        id: 'shared-element',
        group: '등장 · 전환',
        name: '공유 요소 전환',
        en: 'Shared element transition',
        aka: ['Hero transition', 'Morph', 'View transition', 'Magic move'],
        summary: '목록의 작은 사진이 그대로 커지면서 상세 화면의 큰 사진이 되는 전환이에요. 두 화면이 같은 것을 "나눠 갖고" 있어서 어디서 왔는지 눈으로 따라갈 수 있어요.',
        when: '사진 목록 → 상세, 카드 → 펼친 카드처럼 같은 물건이 두 화면에 모두 있을 때.',
        tip: '요즘 브라우저는 View Transitions API 로 몇 줄 만에 만들 수 있어요.',
        code: `/* 두 화면의 같은 요소에 같은 이름을 붙인다 */
.thumb, .hero { view-transition-name: product-photo; }

/* 화면을 바꿀 때 */
document.startViewTransition(() => {
  showDetailPage() // DOM 을 바꾸는 함수
})`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-morph-item" style={{ top: 12 }}>
                    <span className="ug-block ug-bg-blue" />
                    <span className="ug-row-text">
                        <span className="ug-title">바다 앞 숙소</span>
                        <span className="ug-line" />
                    </span>
                </div>
                <div className="ug-m-morph-item" style={{ top: 54 }}>
                    <span className="ug-block ug-bg-green" />
                    <span className="ug-row-text">
                        <span className="ug-title">숲속 오두막</span>
                        <span className="ug-line" />
                    </span>
                </div>
                <div className="ug-m-morph-cover" />
                <div className="ug-m-morph-hero" />
                <div className="ug-m-morph-detail">
                    <div className="ug-title" style={{ fontSize: 10 }}>
                        바다 앞 숙소
                    </div>
                    <TextLines widths={[90, 75, 60]} />
                </div>
            </div>
        ),
    },
    {
        id: 'crossfade',
        group: '등장 · 전환',
        name: '크로스페이드',
        en: 'Crossfade',
        aka: ['Dissolve', '디졸브', '페이드 전환'],
        summary: '앞 그림이 흐려지는 동안 뒤 그림이 진해져서 부드럽게 바뀌는 전환이에요. 영상 편집의 "디졸브"와 같아요.',
        when: '배너 사진 바꾸기, 탭을 바꿔도 크기가 같은 내용.',
        code: `.slide {
  position: absolute; inset: 0;
  opacity: 0;
  transition: opacity .6s ease;
}
.slide.active { opacity: 1; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-xfade">
                    <div className="ug-bg-peach">
                        <Shirt size={30} strokeWidth={1.5} color="#fff" />
                    </div>
                    <div className="ug-bg-blue">
                        <Heart size={28} strokeWidth={1.5} color="#fff" />
                    </div>
                </div>
                <div className="ug-m-xfade-caption">
                    <i />
                    <i />
                </div>
            </div>
        ),
    },
    {
        id: 'page-transition',
        group: '등장 · 전환',
        name: '페이지 전환',
        en: 'Page transition',
        aka: ['Push', 'Slide transition', '화면 밀기'],
        summary: '새 화면이 오른쪽에서 밀고 들어오고 지금 화면은 왼쪽으로 조금 밀려나는 전환이에요. "한 단계 들어갔다"는 느낌을 줘요.',
        when: '목록 → 상세처럼 깊이 들어가는 이동. 뒤로 갈 때는 반대 방향으로 움직여요.',
        code: `/* View Transitions 로 페이지 이동에 붙이기 */
@view-transition { navigation: auto; }

::view-transition-old(root) { animation: .3s slide-out both; }
::view-transition-new(root) { animation: .3s slide-in both; }
@keyframes slide-out { to { transform: translateX(-30%); } }
@keyframes slide-in { from { transform: translateX(100%); } }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-page a">
                    <div className="ug-title">목록</div>
                    {SHOP_ROWS.slice(0, 3).map((r) => (
                        <Row key={r.label} {...r} />
                    ))}
                </div>
                <div className="ug-m-page b">
                    <div className="ug-title">캠핑 의자</div>
                    <div className="ug-block ug-bg-peach" style={{ height: 46 }} />
                    <TextLines widths={[90, 70]} />
                </div>
            </div>
        ),
    },

    /* ───── 반응 ───── */
    {
        id: 'hover-lift',
        group: '반응',
        name: '호버 리프트',
        en: 'Hover lift',
        aka: ['Hover elevation', '떠오르기'],
        summary: '마우스를 올리면 카드가 살짝 떠오르고 그림자가 짙어져요. "이건 누를 수 있어요"라고 알려 주는 신호예요.',
        when: '눌러서 들어가는 카드·타일. 이 UI 도감 타일에도 쓰였어요.',
        tip: '휴대폰에는 마우스 올리기(hover)가 없어요. 호버에만 중요한 정보를 숨기지 마세요.',
        code: `.card {
  transition: transform .2s ease, box-shadow .2s ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, .12);
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-lift-card">
                    <div className="ug-block ug-bg-green" />
                    <span className="ug-title" style={{ fontSize: 7.5 }}>
                        캠핑 의자
                    </span>
                    <span className="ug-line" style={{ width: '60%' }} />
                </div>
                {cursor('ug-m-lift-cursor')}
            </div>
        ),
    },
    {
        id: 'ripple',
        group: '반응',
        name: '리플',
        en: 'Ripple',
        aka: ['물결 효과', 'Ink ripple', 'Material ripple'],
        summary: '누른 자리에서 동그란 물결이 퍼져 나가는 효과예요. 손가락이 정확히 어디를 눌렀는지 보여 줘요.',
        when: '버튼·목록 줄처럼 누르는 곳. 구글의 머티리얼 디자인에서 유명해졌어요.',
        code: `button.addEventListener('pointerdown', (e) => {
  const r = button.getBoundingClientRect()
  const wave = document.createElement('span')
  wave.className = 'wave'
  wave.style.left = e.clientX - r.left + 'px'
  wave.style.top = e.clientY - r.top + 'px'
  button.append(wave)
  wave.addEventListener('animationend', () => wave.remove())
})

button { position: relative; overflow: hidden; }
.wave {
  position: absolute; width: 200px; height: 200px; margin: -100px;
  border-radius: 50%; background: rgba(255, 255, 255, .4);
  animation: ripple .6s ease-out;
}
@keyframes ripple { from { transform: scale(0); } to { transform: scale(1); opacity: 0; } }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-ripple-btn">
                    저장하기
                    <span className="ug-m-ripple-wave" />
                </div>
                {cursor('ug-m-ripple-cursor')}
            </div>
        ),
    },
    {
        id: 'shake',
        group: '반응',
        name: '쉐이크',
        en: 'Shake',
        aka: ['Wiggle', '흔들기', '에러 흔들기'],
        summary: '잘못 입력했을 때 칸이 고개를 젓듯 좌우로 흔들리는 효과예요. 글을 읽지 않아도 "틀렸다"는 걸 알 수 있어요.',
        when: '비밀번호 틀림, 필수 칸을 비우고 제출했을 때.',
        tip: '흔들기만 하지 말고 무엇이 틀렸는지 글로도 꼭 알려 주세요. 화면 읽기 프로그램 사용자는 흔들림을 볼 수 없어요.',
        code: `.shake { animation: shake .4s; border-color: red; }
@keyframes shake {
  20% { transform: translateX(-6px); }
  40% { transform: translateX(6px); }
  60% { transform: translateX(-4px); }
  80% { transform: translateX(3px); }
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-pad" style={{ justifyContent: 'center', gap: 5 }}>
                    <span style={{ fontSize: 8, fontWeight: 600 }}>비밀번호</span>
                    <div className="ug-m-shake-input">
                        {Array.from({ length: 6 }, (_, i) => (
                            <i key={i} />
                        ))}
                    </div>
                    <span className="ug-m-shake-msg">비밀번호가 맞지 않아요</span>
                    <span className="ug-btn" style={{ marginTop: 4 }}>
                        로그인
                    </span>
                </div>
            </div>
        ),
    },
    {
        id: 'like-pop',
        group: '반응',
        name: '좋아요 팡',
        en: 'Like burst',
        aka: ['Pop', 'Bounce', '하트 애니메이션', 'Celebration'],
        summary: '하트를 누르면 움찔 작아졌다가 크게 튀어나오며 작은 조각이 퍼져요. 누른 사람이 기분 좋아지는 "보상" 움직임이에요.',
        when: '좋아요·찜·완료처럼 사용자가 즐거운 일을 했을 때.',
        tip: '자주 누르는 단추라면 짧게(0.3초 안쪽) 해야 질리지 않아요.',
        code: `.heart.on { animation: pop .45s cubic-bezier(.3, 1.6, .5, 1); color: #ef4444; }
@keyframes pop {
  0%   { transform: scale(1); }
  30%  { transform: scale(.8); }
  60%  { transform: scale(1.3); }
  100% { transform: scale(1); }
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-like">
                    {[0, 60, 120, 180, 240, 300].map((a) => (
                        <span key={a} className="ug-m-like-bit" style={{ '--a': `${a}deg` } as CSSProperties} />
                    ))}
                    <span className="ug-m-like-heart">
                        <Heart strokeWidth={0} />
                    </span>
                </div>
            </div>
        ),
    },
    {
        id: 'morphing-icon',
        group: '반응',
        name: '모핑 아이콘',
        en: 'Morphing icon',
        aka: ['Animated icon', '햄버거 → X', 'Icon transition'],
        summary: '아이콘이 다른 아이콘으로 모양을 바꾸는 것이에요. 세 줄 메뉴(햄버거)가 X 로 바뀌면 "다시 누르면 닫혀요"라는 뜻이 돼요.',
        when: '열기/닫기, 재생/일시정지처럼 한 단추가 두 가지 일을 할 때.',
        code: `.burger span { transition: transform .3s, opacity .3s; }
.burger.open span:nth-child(1) { transform: translateY(8px) rotate(45deg); }
.burger.open span:nth-child(2) { opacity: 0; }
.burger.open span:nth-child(3) { transform: translateY(-8px) rotate(-45deg); }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-burger">
                    <i />
                    <i />
                    <i />
                </div>
            </div>
        ),
    },

    /* ───── 로딩 ───── */
    {
        id: 'skeleton-shimmer',
        group: '로딩',
        name: '스켈레톤 반짝임',
        en: 'Skeleton shimmer',
        aka: ['Skeleton loading', '뼈대 화면', 'Shimmer', 'Placeholder'],
        summary: '내용이 오기 전에 회색 뼈대를 먼저 보여 주고, 그 위로 빛이 지나가게 해서 "불러오는 중"임을 알려요.',
        when: '목록·카드처럼 모양을 미리 알 수 있는 화면. 빈 화면보다 덜 기다리는 느낌이 들어요.',
        tip: '실제 내용과 크기·위치를 맞춰야 해요. 다르면 내용이 올 때 화면이 덜컥 움직여요.',
        code: `.skeleton {
  position: relative; overflow: hidden;
  background: #eee; border-radius: 6px;
}
.skeleton::after {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, .7), transparent);
  transform: translateX(-100%);
  animation: shimmer 1.5s infinite;
}
@keyframes shimmer { to { transform: translateX(100%); } }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-pad">
                    <div className="ug-m-skel" style={{ height: 42 }} />
                    {[0, 1].map((i) => (
                        <div key={i} style={{ display: 'flex', gap: 7, alignItems: 'center' }}>
                            <div className="ug-m-skel" style={{ width: 24, height: 24, borderRadius: 12, flex: 'none' }} />
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
                                <div className="ug-m-skel" style={{ height: 6, width: '70%' }} />
                                <div className="ug-m-skel" style={{ height: 6, width: '45%' }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
    {
        id: 'typing-indicator',
        group: '로딩',
        name: '입력 중 표시',
        en: 'Typing indicator',
        aka: ['점 세 개', 'Dot loader', '...'],
        summary: '점 세 개가 차례로 통통 튀며 "상대가 글을 쓰는 중"이거나 "답을 만드는 중"임을 알려요.',
        when: '채팅, AI 답변을 기다릴 때처럼 곧 글이 나타날 자리.',
        code: `.dots span {
  width: 6px; height: 6px; border-radius: 50%;
  background: #999;
  animation: bounce 1.2s infinite;
}
.dots span:nth-child(2) { animation-delay: .15s; }
.dots span:nth-child(3) { animation-delay: .3s; }
@keyframes bounce { 30% { transform: translateY(-4px); } }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-pad" style={{ justifyContent: 'flex-end' }}>
                    <span className="ug-m-bubble">내일 몇 시에 만나?</span>
                    <span className="ug-m-bubble me">7시 어때?</span>
                    <span className="ug-m-bubble ug-m-dots">
                        <i />
                        <i />
                        <i />
                    </span>
                </div>
            </div>
        ),
    },
    {
        id: 'pull-to-refresh',
        group: '로딩',
        name: '당겨서 새로고침',
        en: 'Pull to refresh',
        aka: ['PTR', '끌어내려 새로고침'],
        summary: '맨 위에서 화면을 아래로 끌어당기면 동그란 표시가 나타나고, 놓으면 새 내용을 불러와요.',
        when: '휴대폰 앱의 피드·메일함처럼 새 소식이 자주 오는 목록.',
        tip: '컴퓨터 화면에서는 끌어당기기가 어색하니 새로고침 단추도 함께 두세요.',
        code: `/* 휴대폰 브라우저 기본 동작을 끄고 직접 만들 때 */
body { overscroll-behavior-y: contain; }

let startY = 0
list.addEventListener('touchstart', (e) => { startY = e.touches[0].clientY })
list.addEventListener('touchend', (e) => {
  const pulled = e.changedTouches[0].clientY - startY
  if (list.scrollTop === 0 && pulled > 70) refresh()
})`,
        preview: (
            <div className="ug-screen">
                <span className="ug-m-ptr-spinner">
                    <RefreshCw size={10} strokeWidth={2.5} />
                </span>
                <div className="ug-m-ptr-track">
                    {SHOP_ROWS.slice(0, 4).map((r) => (
                        <Row key={r.label} {...r} />
                    ))}
                </div>
            </div>
        ),
    },

    /* ───── 등장 · 전환 (추가) ───── */
    {
        id: 'slide-in',
        group: '등장 · 전환',
        name: '슬라이드 인',
        en: 'Slide in',
        aka: ['옆에서 밀려 들어오기', 'Slide from side'],
        summary: '내용이 화면 옆에서 미끄러지듯 밀려 들어오는 움직임이에요. 어느 쪽에서 오는지로 방향감을 줘요.',
        when: '사이드 패널이 열릴 때, 알림이 나타날 때, 줄이 하나씩 들어오는 목록에서.',
        tip: '들어오는 방향과 사라지는 방향을 같게 하면 "왔던 곳으로 돌아간다"는 느낌이 나요.',
        code: `.panel {
  transform: translateX(100%);
  transition: transform .35s ease-out;
}
.panel.is-open { transform: translateX(0); }

/* 한 번 재생하는 키프레임 버전 */
@keyframes slide-in {
  from { opacity: 0; transform: translateX(40px); }
  to   { opacity: 1; transform: none; }
}
.item { animation: slide-in .4s ease-out both; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-pad ug-m-slin">
                    <div className="ug-title">새 소식</div>
                    {SHOP_ROWS.slice(0, 3).map((r) => (
                        <Row key={r.label} {...r} />
                    ))}
                </div>
            </div>
        ),
    },
    {
        id: 'card-flip',
        group: '등장 · 전환',
        name: '카드 뒤집기',
        en: 'Card flip',
        aka: ['3D 플립', 'Flip card'],
        summary: '카드가 앞면에서 뒷면으로 팽그르르 뒤집혀요. 한 카드에 두 가지 내용을 담을 수 있어요.',
        when: '단어 카드, 상품 앞면과 상세 설명, 퀴즈 정답 확인처럼 앞뒤 정보를 번갈아 보여 줄 때.',
        tip: '뒷면에는 backface-visibility: hidden 을 꼭 넣어야 뒤집히는 순간 거울처럼 비치지 않아요.',
        code: `.flip { perspective: 600px; }
.flip-inner {
  position: relative;
  transform-style: preserve-3d;
  transition: transform .6s;
}
.flip:hover .flip-inner { transform: rotateY(180deg); }
.face { position: absolute; inset: 0; backface-visibility: hidden; }
.back { transform: rotateY(180deg); }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-flip">
                    <div className="ug-m-flip-in">
                        <div className="ug-m-flip-face ug-bg-peach">
                            <span className="ug-title">apple</span>
                            <span className="ug-line strong" style={{ width: 30 }} />
                        </div>
                        <div className="ug-m-flip-face ug-m-flip-back ug-bg-blue">
                            <span className="ug-title">사과</span>
                            <span className="ug-line strong" style={{ width: 30 }} />
                        </div>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'collapse-expand',
        group: '등장 · 전환',
        name: '접기 · 펼치기',
        en: 'Collapse / Expand',
        aka: ['아코디언 움직임', 'Accordion', 'Height transition'],
        summary: '제목을 누르면 내용이 부드럽게 늘어나며 펼쳐지고, 다시 누르면 줄어들며 접혀요.',
        when: '자주 묻는 질문, 필터 목록, 긴 설명을 접어 두었다가 필요할 때만 보여 줄 때.',
        tip: 'height: auto 는 애니메이션이 안 돼요. grid-template-rows 를 0fr 에서 1fr 로 바꾸면 쉽게 해결돼요.',
        code: `.body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows .3s ease;
}
.body > div { overflow: hidden; }
.item.is-open .body { grid-template-rows: 1fr; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-pad" style={{ gap: 4 }}>
                    <div className="ug-m-coll-head">
                        <span className="ug-title">배송은 얼마나 걸려요?</span>
                        <span className="ug-m-coll-icon">
                            <ChevronDown size={11} strokeWidth={2.5} />
                        </span>
                    </div>
                    <div className="ug-m-coll-body">
                        <TextLines widths={[90, 70, 80]} />
                    </div>
                    <div className="ug-m-coll-head">
                        <span className="ug-title">환불할 수 있나요?</span>
                        <ChevronDown size={11} strokeWidth={2.5} />
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'list-reorder',
        group: '등장 · 전환',
        name: '순서 바꾸기 움직임',
        en: 'List reorder (FLIP)',
        aka: ['FLIP 애니메이션', '목록 재정렬', 'Layout animation'],
        summary: '목록의 순서가 바뀔 때 줄이 휙 순간이동하지 않고 제자리로 미끄러져 가요. 어디로 갔는지 눈으로 따라갈 수 있어요.',
        when: '정렬 기준을 바꿀 때, 순위가 바뀔 때, 드래그로 순서를 옮길 때.',
        tip: 'FLIP 은 First(처음 위치)·Last(나중 위치)·Invert(되돌려 놓기)·Play(재생)의 약자예요. framer-motion 의 layout 속성이 대신해 줘요.',
        code: `// 1) 처음 위치 기록  2) 순서 바꾸기  3) 차이만큼 되돌리고  4) 0 으로 재생
const first = el.getBoundingClientRect()
reorder()
const last = el.getBoundingClientRect()
el.animate(
  [{ transform: \`translateY(\${first.top - last.top}px)\` }, { transform: 'none' }],
  { duration: 300, easing: 'ease-in-out' },
)`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-pad">
                    <div className="ug-title">인기 순위</div>
                    <div className="ug-m-ro">
                        <div className="ug-m-ro-a">
                            <Row tone="peach" label="1위 의자" />
                        </div>
                        <div className="ug-m-ro-b">
                            <Row tone="blue" label="2위 책상" />
                        </div>
                        <div className="ug-m-ro-c">
                            <Row tone="green" label="3위 헬멧" />
                        </div>
                    </div>
                </div>
            </div>
        ),
    },

    /* ───── 반응 (추가) ───── */
    {
        id: 'tilt-3d',
        group: '반응',
        name: '기울어지는 카드',
        en: '3D tilt',
        aka: ['틸트 효과', 'Tilt card', 'Perspective tilt'],
        summary: '마우스를 따라 카드가 입체적으로 살짝 기울어져요. 카드가 공중에 떠 있는 것처럼 느껴져요.',
        when: '포트폴리오 카드, 상품 카드, 게임 카드처럼 눈길을 끌고 싶은 큰 카드.',
        tip: '기울기는 10~15도 안쪽이 좋아요. 터치 화면에는 마우스가 없으니 꼭 필요한 정보는 기울기에 기대지 마세요.',
        code: `.wrap { perspective: 800px; }
.card { transition: transform .1s; }

card.addEventListener('mousemove', (e) => {
  const r = card.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width - 0.5
  const y = (e.clientY - r.top) / r.height - 0.5
  card.style.transform = \`rotateY(\${x * 20}deg) rotateX(\${-y * 20}deg)\`
})
card.addEventListener('mouseleave', () => { card.style.transform = '' })`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-tilt">
                    <div className="ug-m-tilt-card ug-bg-lavender">
                        <span className="ug-title">한정판</span>
                        <TextLines widths={[90, 60]} />
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'press-scale',
        group: '반응',
        name: '누르면 작아지기',
        en: 'Press scale',
        aka: ['Active scale', '눌림 효과', 'Tap feedback'],
        summary: '버튼을 누르는 동안 살짝 작아졌다가 떼면 돌아와요. 진짜로 눌린 것 같은 손맛이 나요.',
        when: '버튼·카드·아이콘처럼 눌러 보는 모든 것. 눌렀다는 걸 바로 알려 줘요.',
        tip: '0.95~0.97 배 정도가 적당해요. 너무 작아지면 장난스러워 보여요.',
        code: `.btn {
  transition: transform .12s ease, box-shadow .12s ease;
}
.btn:active {
  transform: scale(0.95);
}

/* Tailwind */
<button className="transition active:scale-95">저장</button>`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-pscale-wrap">
                    <span className="ug-btn ug-m-pscale-btn">구매하기</span>
                </div>
                {cursor('ug-m-pscale-cur')}
            </div>
        ),
    },
    {
        id: 'magnetic-button',
        group: '반응',
        name: '자석 버튼',
        en: 'Magnetic button',
        aka: ['마그네틱 버튼', 'Magnetic hover'],
        summary: '마우스가 가까이 다가오면 버튼이 자석처럼 커서 쪽으로 살짝 끌려와요.',
        when: '랜딩 페이지의 큰 행동 유도 버튼(CTA)처럼 사용자의 눈길을 모으고 싶은 곳.',
        tip: '이동 거리는 8~12px 정도로 작게 해요. 터치 기기에서는 효과가 없으니 장식으로만 생각하세요.',
        code: `btn.addEventListener('mousemove', (e) => {
  const r = btn.getBoundingClientRect()
  const dx = e.clientX - (r.left + r.width / 2)
  const dy = e.clientY - (r.top + r.height / 2)
  btn.style.transform = \`translate(\${dx * 0.3}px, \${dy * 0.3}px)\`
})
btn.addEventListener('mouseleave', () => { btn.style.transform = '' })
/* CSS: transition: transform .2s ease-out; */`,
        preview: (
            <div className="ug-screen">
                <span className="ug-btn ug-m-mag-btn">시작하기</span>
                {cursor('ug-m-mag-cur')}
            </div>
        ),
    },
    {
        id: 'confetti',
        group: '반응',
        name: '축하 꽃가루',
        en: 'Confetti',
        aka: ['컨페티', '폭죽 효과', 'Celebration'],
        summary: '목표를 이뤘을 때 알록달록한 조각이 사방으로 터져 나왔다가 떨어지는 효과예요.',
        when: '결제 완료, 미션 성공, 가입 환영처럼 기쁜 순간을 크게 축하하고 싶을 때.',
        tip: '정말 기쁜 순간에만 쓰세요. 자주 터지면 금방 지겨워져요. canvas-confetti 라이브러리가 편해요.',
        code: `/* 간단한 방법: 라이브러리 */
import confetti from 'canvas-confetti'
confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } })

/* CSS 조각 하나 */
.piece { animation: burst 1.2s ease-out forwards; }
@keyframes burst {
  from { transform: translate(0, 0) scale(.3); }
  to   { transform: translate(var(--x), var(--y)) rotate(var(--r)); opacity: 0; }
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-conf">
                    {CONFETTI.map((c, i) => (
                        <i
                            key={i}
                            className={c.tone}
                            style={{ '--x': `${c.x}px`, '--y': `${c.y}px`, '--r': `${c.r}deg` } as CSSProperties}
                        />
                    ))}
                </div>
                <div className="ug-m-conf-msg ug-title">주문 완료!</div>
            </div>
        ),
    },

    /* ───── 로딩 (추가) ───── */
    {
        id: 'spinner',
        group: '로딩',
        name: '스피너',
        en: 'Spinner',
        aka: ['로딩 아이콘', 'Loading spinner', '빙글빙글'],
        summary: '동그란 고리가 빙글빙글 돌면서 "지금 불러오는 중이에요"라고 알려 줘요.',
        when: '얼마나 걸릴지 모르는 짧은 기다림. 버튼 안이나 화면 가운데에 써요.',
        tip: '3초 이상 걸리면 진행 막대나 스켈레톤으로 바꿔 주는 게 좋아요. 스크린리더용으로 role="status" 도 달아요.',
        code: `.spinner {
  width: 32px; height: 32px;
  border: 4px solid #e5e7eb;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin .9s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

<div class="spinner" role="status" aria-label="불러오는 중"></div>`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-ring-wrap">
                    <span className="ug-m-ring" />
                    <span className="ug-title">불러오는 중</span>
                </div>
            </div>
        ),
    },
    {
        id: 'dots-loader',
        group: '로딩',
        name: '점 로더',
        en: 'Dots loader',
        aka: ['점 세 개 로딩', 'Bouncing dots', 'Three dots'],
        summary: '점 세 개가 차례로 커졌다 작아지며 물결처럼 움직여요. 부드럽고 가벼운 느낌이에요.',
        when: '버튼 안이나 짧은 문장 옆에서 "잠시만요"를 알려 줄 때.',
        tip: '점마다 animation-delay 를 조금씩 다르게 주면 물결이 생겨요.',
        code: `.dots { display: flex; gap: 6px; }
.dots i {
  width: 10px; height: 10px; border-radius: 50%;
  background: currentColor;
  animation: pulse 1.2s ease-in-out infinite both;
}
.dots i:nth-child(2) { animation-delay: .15s; }
.dots i:nth-child(3) { animation-delay: .3s; }
@keyframes pulse {
  0%, 70%, 100% { transform: scale(.5); opacity: .4; }
  35% { transform: scale(1.15); opacity: 1; }
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-dl-wrap">
                    <span className="ug-m-dl">
                        <i />
                        <i />
                        <i />
                    </span>
                    <span className="ug-title">잠시만요</span>
                </div>
            </div>
        ),
    },
    {
        id: 'top-loading-bar',
        group: '로딩',
        name: '상단 로딩 막대',
        en: 'Top loading bar',
        aka: ['페이지 로딩 바', 'NProgress', 'Progress bar on top'],
        summary: '화면 맨 위에 얇은 막대가 쭉 차오르며 페이지가 바뀌는 중이라는 걸 알려 줘요. 유튜브·깃허브에서 볼 수 있어요.',
        when: '페이지를 이동하거나 데이터를 불러올 때, 화면을 가리지 않고 조용히 알리고 싶을 때.',
        tip: '실제 진행률을 모르면 80%까지는 천천히 올리고, 끝나면 100%로 채운 뒤 사라지게 해요. NProgress 같은 라이브러리가 있어요.',
        code: `.top-bar {
  position: fixed; top: 0; left: 0;
  height: 3px; width: 0;
  background: #3b82f6;
  transition: width .3s ease, opacity .3s;
}

// 시작: 80% 까지 / 끝: 100% 로 채우고 숨기기
bar.style.width = '80%'
await load()
bar.style.width = '100%'
bar.style.opacity = '0'`,
        preview: (
            <div className="ug-screen">
                <span className="ug-m-topbar" />
                <div className="ug-m-pad" style={{ top: 16 }}>
                    <div className="ug-title">내 주문</div>
                    <TextLines widths={[90, 75, 85, 60]} />
                    <div className="ug-block ug-bg-sky" style={{ height: 40 }} />
                </div>
            </div>
        ),
    },
    {
        id: 'progressive-image',
        group: '로딩',
        name: '점점 선명한 이미지',
        en: 'Progressive image (blur-up)',
        aka: ['흐릿하다 선명해지는 이미지', '블러 업', 'Blur-up', 'LQIP'],
        summary: '큰 사진이 도착하기 전에 아주 작고 흐릿한 사진을 먼저 보여 주고, 도착하면 선명하게 바뀌어요.',
        when: '사진이 많은 블로그·갤러리·쇼핑몰에서 빈 칸 없이 자연스럽게 사진을 띄우고 싶을 때.',
        tip: 'Next.js 의 Image 는 placeholder="blur" 옵션으로 이걸 해 줘요.',
        code: `.photo {
  filter: blur(12px);
  transform: scale(1.1);
  transition: filter .5s ease-out, transform .5s ease-out;
}
.photo.is-loaded { filter: none; transform: none; }

<img src={big} onLoad={(e) => e.currentTarget.classList.add('is-loaded')} />

/* Next.js */
<Image src={photo} alt="" placeholder="blur" />`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-prog">
                    <div className="ug-m-prog-img ug-bg-sky">
                        <span className="ug-m-prog-sun" />
                        <span className="ug-m-prog-hill ug-bg-green" />
                        <span className="ug-m-prog-hill2 ug-bg-lavender" />
                    </div>
                </div>
                <div className="ug-m-pad" style={{ top: 86 }}>
                    <div className="ug-title">제주 해변</div>
                    <TextLines widths={[80]} />
                </div>
            </div>
        ),
    },

    /* ───── 속도 · 곡선 ───── */
    {
        id: 'easing-curves',
        group: '속도 · 곡선',
        name: '이징 곡선',
        en: 'Easing',
        aka: ['가속 곡선', 'ease-in / ease-out', 'Timing function'],
        summary: '같은 거리를 같은 시간에 가도 "처음에 느리게 출발할지, 끝에서 천천히 멈출지"가 달라요. 그 속도 변화를 정하는 것이 이징이에요.',
        when: '모든 움직임에서. 나타날 때는 ease-out, 사라질 때는 ease-in, 화면 안에서 옮길 때는 ease-in-out 이 자연스러워요.',
        tip: 'linear 는 기계 같아서 화면 요소에는 잘 안 맞아요. 돌아가는 로딩 아이콘 같은 반복 움직임에만 써요.',
        code: `.box { transition: transform .4s ease-out; }

/* 이름 */
ease-in      /* 느리게 시작, 빠르게 끝 */
ease-out     /* 빠르게 시작, 느리게 끝 */
ease-in-out  /* 양쪽 모두 천천히 */
linear       /* 일정한 속도 */

/* 직접 만들기 */
transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1);`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-pad" style={{ gap: 10, top: 16 }}>
                    <div className="ug-m-ease-lane">
                        <b>ease-in</b>
                        <span className="ug-m-ease-track">
                            <i className="ug-m-ease-in" />
                        </span>
                    </div>
                    <div className="ug-m-ease-lane">
                        <b>ease-out</b>
                        <span className="ug-m-ease-track">
                            <i className="ug-m-ease-out" />
                        </span>
                    </div>
                    <div className="ug-m-ease-lane">
                        <b>in-out</b>
                        <span className="ug-m-ease-track">
                            <i className="ug-m-ease-io" />
                        </span>
                    </div>
                    <div className="ug-m-ease-lane">
                        <b>linear</b>
                        <span className="ug-m-ease-track">
                            <i className="ug-m-ease-lin" />
                        </span>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'spring-bounce',
        group: '속도 · 곡선',
        name: '스프링 · 튕김',
        en: 'Spring / Overshoot',
        aka: ['오버슈트', 'Bounce', '탄성 효과'],
        summary: '목표 지점을 살짝 지나쳤다가 용수철처럼 되돌아와 멈추는 움직임이에요. 생동감 있고 장난기 있는 느낌을 줘요.',
        when: '좋아요·알림 배지·팝업이 톡 튀어나올 때처럼 가볍고 재미있는 반응이 필요할 때.',
        tip: '진짜 스프링은 framer-motion 의 type: "spring" 이 쉬워요. CSS 는 cubic-bezier 의 값을 1 보다 크게 하면 흉내 낼 수 있어요.',
        code: `/* CSS: 1 보다 큰 값으로 살짝 지나쳤다가 돌아오기 */
.pop { transition: transform .5s cubic-bezier(0.34, 1.56, 0.64, 1); }
.pop:hover { transform: scale(1.2); }

/* framer-motion */
<motion.div
  animate={{ x: 80 }}
  transition={{ type: 'spring', stiffness: 300, damping: 12 }}
/>`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-pad" style={{ top: 12 }}>
                    <div className="ug-m-spr">
                        <span className="ug-m-spr-line" />
                        <span className="ug-m-spr-box ug-m-spr-a ug-bg-blue" />
                        <span className="ug-m-spr-tag" style={{ top: 24 }}>ease</span>
                        <span className="ug-m-spr-box ug-m-spr-b ug-bg-accent" />
                        <span className="ug-m-spr-tag" style={{ top: 66 }}>spring</span>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'duration-delay',
        group: '속도 · 곡선',
        name: '지속시간 · 지연',
        en: 'Duration & Delay',
        aka: ['duration', 'delay', '움직이는 시간'],
        summary: 'duration 은 움직임이 걸리는 시간, delay 는 시작하기 전에 기다리는 시간이에요. 둘을 조절해서 빠르고 느린 느낌을 만들어요.',
        when: '작은 변화(버튼 색)는 0.1~0.2초, 패널이 열리는 큰 변화는 0.3~0.5초. 여러 개를 차례로 보여 줄 때 delay 를 늘려요.',
        tip: '0.1초보다 짧으면 안 보이고, 1초가 넘으면 답답해요. 사용자가 기다리게 되는 움직임은 0.5초 안쪽으로 해요.',
        code: `.box {
  transition-property: transform, opacity;
  transition-duration: .3s;   /* 걸리는 시간 */
  transition-delay: .1s;      /* 시작 전 기다림 */
}

/* 한 줄로 */
.box { transition: transform .3s ease-out .1s; }

/* 목록을 차례로 */
.item:nth-child(2) { animation-delay: .1s; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-m-pad" style={{ gap: 9, top: 14 }}>
                    <div className="ug-m-dur-lane">
                        <b>짧게</b>
                        <span className="ug-m-dur-track">
                            <i className="ug-m-dur-fast ug-bg-accent" />
                        </span>
                    </div>
                    <div className="ug-m-dur-lane">
                        <b>길게</b>
                        <span className="ug-m-dur-track">
                            <i className="ug-m-dur-slow ug-bg-accent" />
                        </span>
                    </div>
                    <div className="ug-m-dur-lane">
                        <b>늦게 시작</b>
                        <span className="ug-m-dur-track">
                            <i className="ug-m-dur-late ug-bg-accent" />
                        </span>
                    </div>
                </div>
            </div>
        ),
    },
]
