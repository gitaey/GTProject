import type { CSSProperties } from 'react'
import type { GuideEntry } from '../types'

/* ── 미리보기 조각 ── */

const idx = (i: number): CSSProperties => ({ '--i': i }) as CSSProperties

const WEIGHTS: { w: number; label: string }[] = [
    { w: 300, label: 'Light 300' },
    { w: 400, label: 'Regular 400' },
    { w: 500, label: 'Medium 500' },
    { w: 700, label: 'Bold 700' },
    { w: 900, label: 'Black 900' },
]

const SCALE: { size: string; text: string }[] = [
    { size: '20px', text: '제목 Heading' },
    { size: '14px', text: '소제목 Subtitle' },
    { size: '10px', text: '본문 Body text' },
    { size: '7px', text: '작은 글 Caption' },
]

const MARQUEE_A = 'NEW · SALE · 오늘만 · 무료 배송 · '
const MARQUEE_B = '지금 시작해요 · Coming soon · '

/* ── 용어 목록 ── */

export const TYPOGRAPHY_ENTRIES: GuideEntry[] = [
    /* ───── 글꼴 ───── */
    {
        id: 'type-serif-sans',
        group: '글꼴',
        name: '세리프 vs 산세리프',
        en: 'Serif vs Sans-serif',
        aka: ['바탕체 vs 고딕체', '명조 vs 고딕', 'Roman', 'Gothic'],
        summary: '세리프는 글자 끝에 작은 "발(장식)"이 달린 글꼴이고, 산세리프는 발 없이 깔끔한 글꼴이에요. 우리말로는 바탕·명조체와 고딕체예요.',
        when: '책·신문처럼 길게 읽는 글에는 세리프, 화면 속 버튼·메뉴처럼 또렷해야 하는 글에는 산세리프를 많이 써요.',
        tip: '"sans"는 "없다"는 프랑스어예요. 한 화면에서 글꼴은 두세 가지까지만 써야 정돈돼 보여요.',
        code: `body { font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; }   /* 산세리프 */
.article { font-family: Georgia, 'Noto Serif KR', serif; }               /* 세리프 */`,
        preview: (
            <div className="ug-t-stage">
                <div className="ug-t-ss-card serif">
                    <b>Ag</b>
                    <span>Serif · 바탕</span>
                </div>
                <div className="ug-t-ss-card sans">
                    <b>Ag</b>
                    <span>Sans · 고딕</span>
                </div>
            </div>
        ),
    },
    {
        id: 'type-monospace',
        group: '글꼴',
        name: '고정폭 글꼴',
        en: 'Monospace',
        aka: ['등폭 글꼴', 'Fixed-width font', '코드 글꼴', 'Courier'],
        summary: '모든 글자가 똑같은 너비를 차지하는 글꼴이에요. "i"도 "W"도 같은 칸을 써서 줄이 반듯하게 맞아요.',
        when: '코드, 터미널, 표 맞춤 숫자처럼 글자 칸이 세로로 딱 맞아야 할 때.',
        tip: '글꼴 이름 뒤에 꼭 "monospace"를 마지막 대안으로 적어 둬요. 개발자용 글꼴은 0과 O가 다르게 생겼어요.',
        code: `code, pre {
  font-family: ui-monospace, 'SFMono-Regular', Consolas, 'Courier New', monospace;
}
/* ch = 숫자 0 하나의 너비. 고정폭에서는 글자 한 칸 */
.cursor { width: 1ch; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-t-pad">
                    <span className="ug-t-tag">일반 글꼴 — 칸이 들쭉날쭉</span>
                    <p className="ug-t-mo-line">
                        <i className="ug-t-mo-box" />
                        illi 1010 WWWW
                    </p>
                    <span className="ug-t-tag">고정폭 — 칸이 딱딱</span>
                    <p className="ug-t-mo-line mono">
                        <i className="ug-t-mo-box" />
                        illi 1010 WWWW
                    </p>
                </div>
            </div>
        ),
    },
    {
        id: 'type-display',
        group: '글꼴',
        name: '디스플레이 서체',
        en: 'Display typeface',
        aka: ['제목용 글꼴', 'Headline font', '장식체', 'Decorative font', 'Script (필기체)'],
        summary: '크게 한두 줄만 보여 줄 때 쓰는 개성 있는 글꼴이에요. 눈에 확 띄지만 길게 읽기엔 힘들어요.',
        when: '포스터 제목, 로고, 큰 배너 문구처럼 분위기를 만들고 싶은 곳에 써요.',
        tip: '본문에 쓰면 읽기 힘들어요. 제목 글꼴 하나 + 본문 글꼴 하나만 짝지으면 깔끔해요.',
        code: `h1 {
  font-family: 'Playfair Display', Impact, serif;  /* 제목용 */
  font-size: 48px;
  letter-spacing: -0.02em;
}
p { font-family: system-ui, sans-serif; }          /* 본문은 읽기 편한 글꼴 */`,
        preview: (
            <div className="ug-t-stage col">
                <b className="ug-t-disp">Poster</b>
                <span className="ug-t-tag">Display — 제목용 글꼴</span>
            </div>
        ),
    },
    {
        id: 'type-variable-font',
        group: '글꼴',
        name: '가변 폰트',
        en: 'Variable font',
        aka: ['Variable fonts', 'OpenType Variable', 'wght 축', '굵기 슬라이더 글꼴'],
        summary: '글꼴 파일 하나 안에 굵기·너비를 "슬라이더처럼" 연속으로 담은 글꼴이에요. 100, 101, 102… 어떤 굵기든 쓸 수 있고 스르르 바뀌어요.',
        when: '굵기를 부드럽게 애니메이션하거나, 파일 하나로 여러 굵기를 쓰고 싶을 때.',
        tip: '가변 폰트가 아니면 굵기는 계단처럼 툭툭 바뀌어요. 파일 하나라 용량도 줄어요.',
        code: `@font-face {
  font-family: 'Inter';
  src: url('/fonts/InterVariable.woff2') format('woff2');
  font-weight: 100 900;          /* 범위로 선언 */
}
.title { font-family: 'Inter'; font-weight: 640; transition: font-weight .3s; }
.title:hover { font-weight: 900; }`,
        preview: (
            <div className="ug-t-stage col">
                <b className="ug-t-var">Aa 굵기</b>
                <div className="ug-t-axis">
                    <i />
                </div>
                <span className="ug-t-tag">wght 200 ↔ 900</span>
            </div>
        ),
    },
    {
        id: 'type-weight-scale',
        group: '글꼴',
        name: '글자 굵기 단계',
        en: 'Font weight scale',
        aka: ['Font weight', '굵기 100~900', 'Thin · Regular · Bold · Black'],
        summary: '글자 굵기에는 100(가장 얇음)부터 900(가장 굵음)까지 이름 붙은 단계가 있어요. 보통은 400, 굵게는 700이에요.',
        when: '제목은 굵게, 본문은 보통으로, 보조 글은 얇게 — 굵기 차이로 중요도를 나눌 때.',
        tip: '쓰는 글꼴이 그 굵기를 가지고 있어야 해요. 없으면 가장 가까운 굵기로 보여요. 굵기는 3~4단계만 써도 충분해요.',
        code: `.light   { font-weight: 300; }
.regular { font-weight: 400; }   /* normal */
.medium  { font-weight: 500; }
.bold    { font-weight: 700; }   /* bold */
.black   { font-weight: 900; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-t-pad even">
                    {WEIGHTS.map((r, i) => (
                        <p key={r.w} className="ug-t-ws-row" style={{ ...idx(i), fontWeight: r.w }}>
                            {r.label}
                        </p>
                    ))}
                </div>
            </div>
        ),
    },

    /* ───── 글 배치 ───── */
    {
        id: 'type-line-height',
        group: '글 배치',
        name: '행간',
        en: 'Line height',
        aka: ['Leading (레딩)', '줄 간격', 'line-height'],
        summary: '글 줄과 줄 사이의 간격이에요. 좁으면 답답하고 넓으면 시원하지만, 너무 넓으면 줄이 따로 놀아요.',
        when: '본문 가독성을 정할 때. 보통 글자 크기의 1.5~1.7배가 읽기 편해요. 제목은 1.2배쯤으로 좁게 해요.',
        tip: '단위 없는 숫자(1.6)로 쓰면 글자 크기가 바뀌어도 알맞게 따라가요. 한글은 영어보다 약간 넓게(1.6~1.8) 잡아요.',
        code: `p { line-height: 1.6; }       /* 본문: 글자 크기의 1.6배 */
h1 { line-height: 1.2; }      /* 큰 제목: 좁게 */

/* 단위 없는 숫자가 안전: 자식 요소에서도 자기 글자 크기 기준 */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-t-pad even">
                    <p className="ug-t-lh">행간이 좁으면 답답하고, 넓으면 시원해요. 글을 읽기 편한 간격을 찾아요.</p>
                </div>
            </div>
        ),
    },
    {
        id: 'type-letter-spacing',
        group: '글 배치',
        name: '자간',
        en: 'Letter spacing',
        aka: ['Tracking (트래킹)', 'letter-spacing', '글자 사이 간격', 'Kerning (커닝, 글자 쌍 하나씩 조절)'],
        summary: '글자와 글자 사이의 간격이에요. 넓히면 가볍고 고급스러워 보이고, 좁히면 단단하고 빽빽해 보여요.',
        when: '영문 대문자 제목은 자간을 넓히고, 아주 큰 제목은 살짝 좁혀요. 한글 본문은 -0.01em 정도로 아주 약하게만 조절해요.',
        tip: 'em 단위로 쓰면 글자 크기가 바뀌어도 비율이 유지돼요. 소문자 본문의 자간을 넓히면 읽기 힘들어요.',
        code: `.label { text-transform: uppercase; letter-spacing: 0.12em; }  /* 작은 대문자: 넓게 */
.hero  { font-size: 64px; letter-spacing: -0.03em; }            /* 큰 제목: 좁게 */`,
        preview: (
            <div className="ug-t-stage col">
                <b className="ug-t-ls">SPACING</b>
                <b className="ug-t-ls ko">자간 조절</b>
            </div>
        ),
    },
    {
        id: 'type-scale',
        group: '글 배치',
        name: '글자 크기 단계',
        en: 'Type scale',
        aka: ['타입 스케일', 'Typographic hierarchy', '글자 위계', 'Heading levels (h1~h6)'],
        summary: '제목 → 소제목 → 본문 → 작은 글 순서로 크기를 정해진 비율로 줄여 가는 규칙이에요. 크기만 봐도 무엇이 중요한지 알 수 있어요.',
        when: '화면의 글 크기를 하나씩 따로 정하지 않고, 처음부터 4~6단계를 정해 두고 골라 쓸 때.',
        tip: '단계마다 1.25배나 1.5배처럼 같은 비율로 키우면 자연스러워요. 본문은 최소 14~16px, 작은 글도 12px 아래는 피해요.',
        code: `:root {
  --text-sm: 0.875rem;   /* 14px 작은 글 */
  --text-md: 1rem;       /* 16px 본문 */
  --text-lg: 1.25rem;    /* 20px 소제목 (×1.25) */
  --text-xl: 1.5625rem;  /* 25px 제목 (×1.25) */
}
h1 { font-size: var(--text-xl); }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-t-pad even">
                    {SCALE.map((s, i) => (
                        <p
                            key={s.text}
                            className="ug-t-sc"
                            style={{ '--s': s.size, fontWeight: i < 2 ? 800 : 500 } as CSSProperties}
                        >
                            {s.text}
                        </p>
                    ))}
                </div>
            </div>
        ),
    },
    {
        id: 'type-text-align',
        group: '글 배치',
        name: '정렬',
        en: 'Text alignment',
        aka: ['왼쪽 · 가운데 · 오른쪽 · 양쪽 맞춤', 'text-align', 'Justify (양끝 맞춤)', 'Ragged right'],
        summary: '글 줄의 끝을 어디에 맞출지 정해요. 왼쪽 맞춤이 기본이고, 가운데는 제목에, 양쪽 맞춤은 책 본문에 써요.',
        when: '긴 글은 왼쪽 맞춤이 읽기 편해요(눈이 줄 시작을 쉽게 찾아요). 짧은 제목·안내 문구는 가운데도 좋아요.',
        tip: '양쪽 맞춤은 좁은 칸에서 글자 사이가 들쭉날쭉 벌어져요. 한글에는 word-break: keep-all과 함께 써요.',
        code: `.left    { text-align: left; }      /* 기본, 긴 글 */
.center  { text-align: center; }    /* 제목 */
.right   { text-align: right; }     /* 숫자, 날짜 */
.justify { text-align: justify; }   /* 책 본문 */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-t-pad">
                    <span className="ug-t-ta-tag" />
                    <p className="ug-t-ta">
                        글을 어느 쪽에 맞추느냐에 따라 느낌이 달라져요. 책은 양쪽 맞춤, 제목은 가운데가 많아요.
                    </p>
                </div>
            </div>
        ),
    },
    {
        id: 'type-line-clamp',
        group: '글 배치',
        name: '말줄임',
        en: 'Line clamp / Text truncate',
        aka: ['Ellipsis (…)', 'text-overflow', '줄 수 제한', 'Truncate', '더 보기'],
        summary: '글이 길면 정해진 줄 수만 보여 주고, 나머지는 점 세 개(…)로 줄여요. "더 보기"를 누르면 전체가 펼쳐져요.',
        when: '카드 목록의 설명, 게시글 미리보기처럼 카드 높이를 똑같이 맞춰야 할 때.',
        tip: '한 줄이면 text-overflow: ellipsis, 여러 줄이면 line-clamp를 써요. 잘린 글을 읽을 방법(더 보기, 툴팁)도 같이 줘요.',
        code: `/* 한 줄 */
.one { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

/* 여러 줄 (2줄까지) */
.clamp {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-t-pad">
                    <div className="ug-t-cl-card">
                        <span className="ug-title">카드 제목</span>
                        <div className="ug-t-cl-body">
                            <p className="ug-t-cl-full">
                                말줄임은 긴 글을 정해진 줄 수만 보여 주고 나머지는 점 세 개로 줄이는 방법이에요. 카드 목록에서 많이 써요.
                            </p>
                            <p className="ug-t-cl-cut">
                                말줄임은 긴 글을 정해진 줄 수만 보여 주고 나머지는 점 세 개로 줄이는 방법이에요. 카드 목록에서 많이 써요.
                            </p>
                            <span className="ug-t-cl-more">더 보기</span>
                        </div>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'type-keep-all',
        group: '글 배치',
        name: '줄바꿈 (한글 단어 단위)',
        en: 'word-break: keep-all',
        aka: ['단어 줄바꿈', 'word-break', 'overflow-wrap', 'break-all (글자마다 끊기)'],
        summary: '한글은 기본적으로 글자 아무 데서나 줄이 바뀌어서 단어가 반 토막 나요. keep-all은 단어(띄어쓰기) 단위로 줄을 바꿔 줘요.',
        when: '한국어 본문, 카드 설명, 모바일 좁은 화면에서 읽기 좋게 하고 싶을 때. 한국어 사이트는 거의 필수예요.',
        tip: 'URL처럼 아주 긴 한 덩어리는 칸을 넘칠 수 있어요. overflow-wrap: break-word를 같이 써요.',
        code: `body {
  word-break: keep-all;        /* 단어 단위로 줄바꿈 */
  overflow-wrap: break-word;   /* 너무 긴 덩어리만 예외로 끊기 */
}
.force-cut { word-break: break-all; }  /* 글자마다 끊기 (코드·주소용) */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-t-kp">
                    <div className="ug-t-kp-col">
                        <code>break-all</code>
                        <p className="ug-t-kp-box all">오늘 프로그래밍 공부를 시작했어요</p>
                    </div>
                    <div className="ug-t-kp-col">
                        <code>keep-all</code>
                        <p className="ug-t-kp-box keep">오늘 프로그래밍 공부를 시작했어요</p>
                    </div>
                </div>
            </div>
        ),
    },

    /* ───── 글자 효과 ───── */
    {
        id: 'type-typewriter',
        group: '글자 효과',
        name: '타자기 효과',
        en: 'Typewriter effect',
        aka: ['Typing animation', '타이핑 효과', 'Caret (깜박이는 막대)'],
        summary: '글자가 한 글자씩 쳐지듯 나타나고 끝에 깜박이는 막대가 따라다니는 효과예요.',
        when: '소개 페이지 첫 문장, 터미널 느낌의 화면, 챗봇 답변이 "생각하며 쓰는" 느낌을 낼 때.',
        tip: 'CSS 만으로는 글자 수가 정해진 한 줄에 어울려요. 긴 글이나 여러 문장을 돌릴 땐 JS로 한 글자씩 붙여요.',
        code: `.type {
  font-family: monospace;
  width: 13ch;                         /* 글자 수만큼 */
  overflow: hidden; white-space: nowrap;
  border-right: 2px solid;             /* 깜박이는 막대 */
  animation: typing 2s steps(13) both, blink .8s steps(1) infinite;
}
@keyframes typing { from { width: 0; } }
@keyframes blink  { 50% { border-color: transparent; } }`,
        preview: (
            <div className="ug-t-stage col">
                <div className="ug-t-tw">Hello, world!</div>
                <span className="ug-t-tag">한 글자씩 쳐져요</span>
            </div>
        ),
    },
    {
        id: 'type-marquee',
        group: '글자 효과',
        name: '마키 (흐르는 글자)',
        en: 'Marquee / Ticker',
        aka: ['티커', 'News ticker', '흐르는 띠 글자', 'Scrolling text'],
        summary: '글자가 띠처럼 옆으로 계속 흘러가는 효과예요. 뉴스 속보 자막이 대표 예시예요.',
        when: '공지, 할인 안내, 브랜드 문구를 화면 위나 아래에서 계속 보여 줄 때.',
        tip: '같은 글을 두 번 이어 붙이고 반만 이동시키면 끊김 없이 돌아가요. 마우스를 올리면 멈추게 해 주면 읽기 좋아요.',
        code: `<div class="marquee"><div class="track">
  <span>NEW · SALE · </span><span>NEW · SALE · </span>
</div></div>

.marquee { overflow: hidden; white-space: nowrap; }
.track   { display: inline-flex; animation: flow 12s linear infinite; }
@keyframes flow { to { transform: translateX(-50%); } }
.marquee:hover .track { animation-play-state: paused; }`,
        preview: (
            <div className="ug-t-stage col wide">
                <div className="ug-t-mq a">
                    <div className="ug-t-mq-track">
                        <span>{MARQUEE_A}</span>
                        <span>{MARQUEE_A}</span>
                        <span>{MARQUEE_A}</span>
                        <span>{MARQUEE_A}</span>
                    </div>
                </div>
                <div className="ug-t-mq b">
                    <div className="ug-t-mq-track">
                        <span>{MARQUEE_B}</span>
                        <span>{MARQUEE_B}</span>
                        <span>{MARQUEE_B}</span>
                        <span>{MARQUEE_B}</span>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'type-highlight',
        group: '글자 효과',
        name: '하이라이트 밑줄',
        en: 'Highlight / Marker underline',
        aka: ['형광펜 효과', 'Text highlight', 'Marker effect', 'Animated underline', 'Underline sweep'],
        summary: '중요한 글에 형광펜을 칠하거나 밑줄을 그어 주는 효과예요. 왼쪽에서 오른쪽으로 쓱 그어지게 하면 시선을 끌어요.',
        when: '긴 글 속 핵심 단어를 강조하거나, 링크에 마우스를 올렸을 때 밑줄이 그어지게 할 때.',
        tip: '글자 색을 바꾸는 것보다 배경 그라데이션으로 칠하면 길이를 마음대로 움직일 수 있어요. 강조는 한 화면에 몇 군데만 해요.',
        code: `.mark {
  background: linear-gradient(transparent 60%, #f8cf5a 60%) no-repeat;
  background-size: 0% 100%;
  transition: background-size .5s;
}
.mark.is-on { background-size: 100% 100%; }   /* 왼쪽→오른쪽 칠하기 */

.link { background: linear-gradient(currentColor, currentColor) no-repeat 0 100% / 0 2px; }
.link:hover { background-size: 100% 2px; }    /* 밑줄 그어짐 */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-t-pad even">
                    <p className="ug-t-hl-line">
                        이 부분이 가장 <span className="ug-t-mark">중요해요</span>
                    </p>
                    <p className="ug-t-hl-line">
                        <span className="ug-t-under">밑줄</span>은 이렇게 긋고
                    </p>
                    <p className="ug-t-hl-line soft">나머지 글은 그대로 두어요.</p>
                </div>
            </div>
        ),
    },
    {
        id: 'type-text-stroke',
        group: '글자 효과',
        name: '글자 외곽선',
        en: 'Text stroke / Outline text',
        aka: ['Outlined text', '속 빈 글자', '-webkit-text-stroke', 'Hollow text'],
        summary: '글자 속은 비우고 테두리만 그리는 효과예요. 속을 색으로 채우면 반쯤 찬 글자도 만들 수 있어요.',
        when: '배경 사진 위의 큰 제목, 포스터 느낌의 스타일, 마우스를 올리면 속이 차는 호버 효과에.',
        tip: '얇은 글꼴에 쓰면 선이 뭉개져요. 굵고 큰 글자(24px 이상)에 써요. 본문에는 어울리지 않아요.',
        code: `.outline {
  font-size: 48px; font-weight: 900;
  color: transparent;
  -webkit-text-stroke: 1.5px #4f6ef7;   /* 테두리 두께와 색 */
}
/* 속을 왼쪽부터 채우기 */
.outline.fill {
  background: linear-gradient(#4f6ef7, #4f6ef7) no-repeat 0 0 / 0% 100%;
  -webkit-background-clip: text; background-clip: text;
  transition: background-size .6s;
}
.outline.fill:hover { background-size: 100% 100%; }`,
        preview: (
            <div className="ug-t-stage col">
                <b className="ug-t-outline">Outline</b>
                <b className="ug-t-outline ko">외곽선</b>
            </div>
        ),
    },
]
