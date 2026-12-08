import { ArrowRight, Moon, Plus, Power, Sun } from 'lucide-react'
import type { GuideEntry } from '../types'

/* ── 미리보기 조각 ── */

interface DarkLayerProps {
    mode: 'light' | 'night'
}

/** 다크 모드 비교용: 같은 카드를 밝게 / 어둡게 */
function DarkLayer({ mode }: DarkLayerProps) {
    return (
        <div className={`ug-s-dm-layer ${mode}`}>
            <div className="ug-s-dm-card">
                <div className="ug-s-dm-head">
                    <span className="ug-s-lbl">{mode === 'light' ? '라이트' : '다크'}</span>
                    {mode === 'light' ? <Sun size={11} /> : <Moon size={11} />}
                </div>
                <div className="ug-line" style={{ width: '90%' }} />
                <div className="ug-line" style={{ width: '65%' }} />
                <div className="ug-s-dm-btn">확인</div>
            </div>
        </div>
    )
}

const PIXEL_HEART: string[] = ['01100110', '11111111', '11111111', '11111111', '01111110', '00111100', '00011000']

/* ── 용어 목록 ── */

export const STYLE_ENTRIES: GuideEntry[] = [
    /* ───── 스타일 ───── */
    {
        id: 'style-flat',
        group: '스타일',
        name: '플랫 디자인',
        en: 'Flat design',
        aka: ['납작한 디자인', 'Flat UI'],
        summary: '그림자·반짝임 없이 단색 면과 또렷한 글자로만 만드는 스타일이에요. 종이를 오려 붙인 것처럼 납작해요.',
        when: '빠르고 깔끔하게 보여 주고 싶을 때. 거의 모든 앱과 웹이 이 바탕 위에서 시작해요.',
        tip: '너무 납작하면 어디가 눌리는 버튼인지 헷갈릴 수 있어요. 색과 글자 굵기로 구별해 주세요.',
        code: `.card { background: #fff; border-radius: 4px; }
.button {
  background: #3b82f6;
  color: #fff;
  border: 0;
  border-radius: 2px;
  /* 그림자 · 그라데이션 없음 */
}
.button:hover { background: #2563eb; }`,
        preview: (
            <div className="ug-s-bg ug-s-flat">
                <div className="ug-s-card">
                    <span className="ug-s-lbl">오늘의 색</span>
                    <div className="ug-s-flat-dots">
                        <i />
                        <i />
                        <i />
                    </div>
                    <div className="ug-s-flat-btn">저장</div>
                </div>
            </div>
        ),
    },
    {
        id: 'style-material',
        group: '스타일',
        name: '머티리얼 (그림자 높이)',
        en: 'Material design',
        aka: ['Elevation', '그림자 단계', '카드 높이'],
        summary: '화면을 종이 여러 장이 겹쳐 있는 것처럼 만드는 스타일이에요. 높이 뜬 종이일수록 그림자가 크고 흐려요.',
        when: '카드·팝업·떠 있는 버튼처럼 "무엇이 위에 있는지" 보여 줘야 할 때.',
        tip: '그림자는 가장 낮은 것부터 단계별로 정해 두고 돌려 쓰면 화면이 일정해 보여요.',
        code: `.card-1 { box-shadow: 0 1px 3px rgba(0,0,0,.12), 0 1px 2px rgba(0,0,0,.24); }
.card-2 { box-shadow: 0 3px 6px rgba(0,0,0,.16), 0 3px 6px rgba(0,0,0,.23); }
.card-4 { box-shadow: 0 14px 28px rgba(0,0,0,.25), 0 10px 10px rgba(0,0,0,.22); }

.card { transition: box-shadow .2s, transform .2s; }
.card:hover { box-shadow: 0 14px 28px rgba(0,0,0,.25); transform: translateY(-4px); }`,
        preview: (
            <div className="ug-s-bg ug-s-mat">
                <div className="ug-s-card">
                    <span className="ug-s-lbl">카드</span>
                    <div className="ug-line" style={{ width: '85%' }} />
                    <div className="ug-line" style={{ width: '60%' }} />
                    <span className="ug-s-mat-fab">
                        <Plus size={14} />
                    </span>
                </div>
            </div>
        ),
    },
    {
        id: 'style-glassmorphism',
        group: '스타일',
        name: '글래스모피즘',
        en: 'Glassmorphism',
        aka: ['Frosted glass', '반투명 유리', '젖빛 유리'],
        summary: '흐릿한 유리판처럼 뒤가 은은하게 비쳐 보이는 반투명 카드예요. 뒤에 색이 있어야 예뻐요.',
        when: '화려한 배경 위에 떠 있는 카드·메뉴·음악 플레이어처럼 분위기를 내고 싶을 때.',
        tip: '글자 뒤가 복잡하면 읽기 어려워요. 글자색 대비를 확인하세요. 흐림 효과(backdrop-filter)는 느린 기기에서 무거울 수 있어요.',
        code: `.glass {
  background: rgba(255, 255, 255, 0.22);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 14px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
}`,
        preview: (
            <div className="ug-s-bg ug-s-glass">
                <span className="ug-s-glass-blob a" />
                <span className="ug-s-glass-blob b" />
                <div className="ug-s-card">
                    <span className="ug-s-lbl">유리 카드</span>
                    <div className="ug-line" style={{ width: '90%' }} />
                    <div className="ug-line" style={{ width: '60%' }} />
                </div>
            </div>
        ),
    },
    {
        id: 'style-neumorphism',
        group: '스타일',
        name: '뉴모피즘',
        en: 'Neumorphism',
        aka: ['Soft UI', '말랑 UI', '볼록·오목 스타일'],
        summary: '배경과 같은 색인 버튼이 밝은 그림자·어두운 그림자 두 개로 살짝 튀어나와 보이는 스타일이에요. 누르면 안으로 쏙 들어가요.',
        when: '계산기·음악 조절기·스마트홈처럼 부드러운 만지는 느낌을 주는 작은 화면.',
        tip: '대비가 약해서 글자와 버튼 경계가 흐려요. 접근성(시력이 약한 사람도 보기)이 중요하면 조심해서 쓰세요.',
        code: `.neu { background: #e0e5ec; }
.neu-button {
  background: #e0e5ec;
  border-radius: 18px;
  box-shadow: 7px 7px 14px #a3b1c6, -7px -7px 14px #ffffff;
}
.neu-button:active {
  box-shadow: inset 6px 6px 12px #a3b1c6, inset -6px -6px 12px #ffffff;
}`,
        preview: (
            <div className="ug-s-bg ug-s-neu">
                <div className="ug-s-neu-btn">눌러 보세요</div>
            </div>
        ),
    },
    {
        id: 'style-claymorphism',
        group: '스타일',
        name: '클레이모피즘',
        en: 'Claymorphism',
        aka: ['Clay UI', '점토 스타일', '3D 말랑'],
        summary: '찰흙 장난감처럼 통통하고 둥글고 말랑한 느낌의 스타일이에요. 안쪽 그림자로 부풀어 오른 모양을 만들어요.',
        when: '어린이용·친근한 서비스, 캐릭터가 나오는 소개 화면.',
        tip: '그림자가 여러 겹이라 만들기가 번거로워요. 디자인 도구에서 값을 뽑아 변수로 쓰면 편해요.',
        code: `.clay {
  background: #b9a7ff;
  border-radius: 28px;
  box-shadow:
    inset -8px -8px 14px rgba(70, 40, 160, 0.35),
    inset 8px 8px 14px rgba(255, 255, 255, 0.55),
    8px 14px 22px rgba(120, 90, 200, 0.4);
}`,
        preview: (
            <div className="ug-s-bg ug-s-clay">
                <div className="ug-s-card">
                    <div className="ug-s-clay-face">
                        <i />
                        <i />
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'style-neo-brutalism',
        group: '스타일',
        name: '네오 브루탈리즘',
        en: 'Neo-brutalism',
        aka: ['Brutalism', '브루탈리즘', '거친 디자인'],
        summary: '굵은 검정 테두리와 번지지 않는 딱딱한 그림자, 쨍한 색을 쓰는 스타일이에요. 일부러 투박하게 만들어서 개성을 보여 줘요.',
        when: '스타트업·포트폴리오·이벤트 페이지처럼 눈에 확 띄고 싶을 때.',
        tip: '버튼을 누르면 그림자만큼 몸이 이동하게 하면 진짜 눌리는 느낌이 나요.',
        code: `.brut {
  background: #fff;
  border: 3px solid #000;
  border-radius: 0;
  box-shadow: 6px 6px 0 #000; /* 흐림(blur) 0 */
}
.brut-button { background: #ff6b9d; box-shadow: 3px 3px 0 #000; }
.brut-button:active { transform: translate(3px, 3px); box-shadow: 0 0 0 #000; }`,
        preview: (
            <div className="ug-s-bg ug-s-brut">
                <div className="ug-s-card">
                    <span className="ug-s-lbl">쾅! 세일</span>
                    <div className="ug-line" style={{ width: '80%' }} />
                    <div className="ug-s-brut-btn">누르기</div>
                </div>
            </div>
        ),
    },
    {
        id: 'style-skeuomorphism',
        group: '스타일',
        name: '스큐어모피즘',
        en: 'Skeuomorphism',
        aka: ['실물 모방', '리얼 스타일'],
        summary: '진짜 물건처럼 반짝이는 금속·유리·가죽 질감을 흉내 내는 스타일이에요. 눌리는 버튼과 켜지는 불빛이 진짜 같아요.',
        when: '기계 조작판·악기·게임처럼 실물 느낌이 도움이 될 때. 옛날 아이폰 화면이 대표적이에요.',
        tip: '그림자와 그라데이션이 많아서 만들기도 무겁고 오래되어 보이기 쉬워요. 한두 군데에만 쓰는 게 좋아요.',
        code: `.knob {
  border-radius: 50%;
  background: radial-gradient(circle at 35% 25%, #fff 0%, #d7dce3 45%, #9ca5b2 100%);
  box-shadow:
    0 4px 6px rgba(0, 0, 0, 0.4),
    inset 0 -2px 3px rgba(0, 0, 0, 0.25),
    inset 0 2px 2px rgba(255, 255, 255, 0.9);
}
.knob:active { transform: translateY(3px); }`,
        preview: (
            <div className="ug-s-bg ug-s-skeu">
                <div className="ug-s-skeu-ring">
                    <div className="ug-s-skeu-btn">
                        <Power size={20} />
                    </div>
                </div>
                <span className="ug-s-skeu-led" />
            </div>
        ),
    },
    {
        id: 'style-dark-mode',
        group: '스타일',
        name: '다크 모드',
        en: 'Dark mode',
        aka: ['Dark theme', '어두운 테마', '야간 모드'],
        summary: '배경을 어둡게, 글자를 밝게 바꾸는 화면이에요. 어두운 곳에서 눈이 덜 부시고 배터리도 아낄 수 있어요.',
        when: '밤에 쓰는 앱, 코드 편집기, 영상·사진 보는 화면. 사용자가 고를 수 있게 해 주는 것이 좋아요.',
        tip: '순수한 검정(#000)보다 약간 밝은 남색·회색이 눈이 편해요. 그림자는 안 보이니 얇은 테두리로 구분하세요.',
        code: `:root { --bg: #eef1f5; --card: #fff; --text: #1f2937; }
.dark { --bg: #0f172a; --card: #1e293b; --text: #e5ebf3; }

body { background: var(--bg); color: var(--text); }
.card { background: var(--card); }

/* 기기 설정을 따르기 */
@media (prefers-color-scheme: dark) { :root { --bg: #0f172a; } }`,
        preview: (
            <div className="ug-s-bg">
                <DarkLayer mode="light" />
                <DarkLayer mode="night" />
            </div>
        ),
    },

    /* ───── 효과 ───── */
    {
        id: 'style-mesh-gradient',
        group: '효과',
        name: '그라데이션 메시',
        en: 'Mesh gradient',
        aka: ['오로라 배경', 'Aurora gradient', '번지는 색 배경'],
        summary: '여러 색이 한 점씩 퍼져서 부드럽게 섞이는 배경이에요. 천천히 움직이면 오로라처럼 보여요.',
        when: '소개 페이지 맨 위 큰 영역, 로그인 화면 배경, 앱 소개 이미지.',
        tip: '배경이 화려하면 글자 읽기가 어려워요. 글자 뒤는 한 가지 색이 우세하도록 정하거나 그림자를 주세요.',
        code: `.mesh {
  background-color: #4f46e5;
  background-image:
    radial-gradient(at 20% 25%, #f472b6 0, transparent 50%),
    radial-gradient(at 80% 20%, #22d3ee 0, transparent 50%),
    radial-gradient(at 30% 85%, #facc15 0, transparent 50%);
  background-size: 160% 160%;
  animation: flow 8s ease-in-out infinite;
}
@keyframes flow { 50% { background-position: 100% 100%; } }`,
        preview: <div className="ug-s-bg ug-s-mesh">Aurora</div>,
    },
    {
        id: 'style-backdrop-blur',
        group: '효과',
        name: '블러 배경',
        en: 'Backdrop blur',
        aka: ['배경 흐림', 'Frosted bar', 'Blur behind'],
        summary: '내 뒤에 있는 것만 흐리게 만드는 효과예요. 스크롤하는 내용 위에 뜬 맨 위 메뉴줄에 많이 써요.',
        when: '고정 헤더·하단 탭·팝업 뒷배경. 뒤가 비치면서도 글자는 읽히게 하고 싶을 때.',
        tip: 'backdrop-filter 는 계산이 무거워서 큰 면적이나 여러 개에 쓰면 느려질 수 있어요. 지원하지 않는 곳을 위해 배경색도 함께 주세요.',
        code: `.bar {
  position: sticky;
  top: 0;
  background: rgba(255, 255, 255, 0.35); /* 기본 배경색도 꼭 */
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}`,
        preview: (
            <div className="ug-s-bg ug-s-blur">
                <span className="ug-s-blur-shape a" />
                <span className="ug-s-blur-shape b" />
                <span className="ug-s-blur-shape c" />
                <div className="ug-s-blur-text">
                    <div className="ug-line strong" />
                    <div className="ug-line strong" style={{ width: '70%' }} />
                </div>
                <div className="ug-s-blur-panel">흐릿한 유리</div>
            </div>
        ),
    },
    {
        id: 'style-grain',
        group: '효과',
        name: '그레인 · 노이즈 텍스처',
        en: 'Grain / Noise texture',
        aka: ['필름 질감', 'Film grain', '거친 질감'],
        summary: '화면 위에 필름 사진 같은 작은 알갱이를 살짝 얹는 효과예요. 너무 매끈한 그라데이션이 한결 따뜻하고 손맛 있게 보여요.',
        when: '그라데이션 배경, 일러스트, 감성 브랜드 페이지.',
        tip: '알갱이는 아주 옅게 (10~20%). 이미지를 SVG 로 만들면 용량이 거의 안 들어요.',
        code: `.grain { position: relative; }
.grain::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");
  mix-blend-mode: overlay;
  opacity: 0.2;
  pointer-events: none;
}`,
        preview: (
            <div className="ug-s-bg ug-s-grain">
                <span className="ug-s-grain-txt">Grain</span>
            </div>
        ),
    },
    {
        id: 'style-outline',
        group: '효과',
        name: '아웃라인 · 두꺼운 테두리',
        en: 'Outline / Thick border',
        aka: ['Border', 'Stroke', '윤곽선'],
        summary: '테두리 선으로 모양을 만드는 방법이에요. 얇으면 가볍고, 두꺼우면 힘이 있어 보여요. outline 은 상자 바깥에 한 줄 더 그려요.',
        when: '고스트(속이 빈) 버튼, 선택된 카드 표시, 키보드로 이동할 때의 포커스 표시.',
        tip: 'outline 은 공간을 차지하지 않아서 레이아웃이 흔들리지 않아요. 포커스 표시는 지우지 말고 꼭 남기세요.',
        code: `.box {
  border: 4px solid #1f2937;
  border-radius: 8px;
  outline: 2px solid #3b82f6;
  outline-offset: 5px; /* 테두리와 바깥 선 사이 간격 */
}
.ghost-button { background: transparent; border: 2px solid currentColor; }
:focus-visible { outline: 3px solid #3b82f6; outline-offset: 2px; }`,
        preview: (
            <div className="ug-s-bg ug-s-outl">
                <div className="ug-s-outl-box">테두리</div>
            </div>
        ),
    },
    {
        id: 'style-radius',
        group: '효과',
        name: '둥근 모서리',
        en: 'Border radius scale',
        aka: ['Rounded corners', '라운드', '필(알약) 모양'],
        summary: '모서리를 얼마나 둥글게 할지 정하는 거예요. 각지면 딱딱하고 진지하고, 둥글면 부드럽고 친근해요.',
        when: '서비스 분위기를 정할 때. 0 · 4 · 8 · 16 · 999 처럼 단계를 미리 정해 두고 같은 용도에 같은 값을 써요.',
        tip: '카드 안의 버튼은 카드보다 조금 덜 둥글게 하면 자연스러워요. 완전한 알약 모양은 999px 을 주면 돼요.',
        code: `:root {
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-pill: 999px;
}
.card { border-radius: var(--radius-lg); }
.chip { border-radius: var(--radius-pill); }`,
        preview: (
            <div className="ug-s-bg ug-s-rad">
                <div className="ug-s-rad-box" />
                <div className="ug-s-rad-btns">
                    <i />
                    <i />
                    <i />
                </div>
            </div>
        ),
    },
    {
        id: 'style-glow',
        group: '효과',
        name: '글로우 (네온)',
        en: 'Glow / Neon',
        aka: ['Neon glow', '발광 효과', '빛번짐'],
        summary: '글자나 선 둘레에 빛이 번지는 효과예요. 어두운 배경에서 네온사인처럼 반짝여요.',
        when: '게임·음악·사이버 느낌, 다크 모드에서 중요한 버튼을 돋보이게 할 때.',
        tip: '그림자 값을 여러 겹 쌓으면 더 진짜 같아요. 밝은 배경에서는 거의 안 보여요.',
        code: `.neon {
  color: #cffafe;
  border: 2px solid #22d3ee;
  text-shadow: 0 0 4px #22d3ee, 0 0 12px #22d3ee, 0 0 24px #06b6d4;
  box-shadow: 0 0 6px #22d3ee, 0 0 18px rgba(34, 211, 238, .7),
    inset 0 0 10px rgba(34, 211, 238, .5);
}`,
        preview: (
            <div className="ug-s-bg ug-s-glow">
                <div className="ug-s-glow-box">OPEN</div>
            </div>
        ),
    },
    {
        id: 'style-gradient-text',
        group: '효과',
        name: '그라데이션 텍스트',
        en: 'Gradient text',
        aka: ['Text gradient', '무지개 글자', 'background-clip text'],
        summary: '글자 모양대로 배경을 오려서, 글자 안에 색이 서서히 변하게 만드는 효과예요.',
        when: '큰 제목·브랜드 이름·핵심 숫자처럼 한눈에 띄어야 할 짧은 글.',
        tip: '긴 문장에는 읽기 힘들어요. 색 대비가 낮은 구간이 생기지 않는지 확인하세요.',
        code: `.gradient-text {
  background-image: linear-gradient(90deg, #6366f1, #ec4899, #f59e0b);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent; /* 못 쓰는 곳 대비 */
}`,
        preview: (
            <div className="ug-s-bg ug-s-gtxt">
                <div className="ug-s-gtxt-big">디자인</div>
                <div className="ug-line" style={{ width: 90 }} />
            </div>
        ),
    },
    /* ───── 스타일 (추가) ───── */
    {
        id: 'style-minimal',
        group: '스타일',
        name: '미니멀',
        en: 'Minimal',
        aka: ['Minimalism', '여백 디자인', '덜어내기'],
        summary: '꼭 필요한 것만 남기고 나머지는 비워 두는 스타일이에요. 넓은 여백과 얇은 선, 한두 가지 색이 전부예요.',
        when: '포트폴리오·브랜드 소개처럼 내용 하나하나를 또렷하게 보여 주고 싶을 때.',
        tip: '비어 있다고 아무렇게나 두면 안 돼요. 여백의 크기를 일정한 규칙(8px 단위 등)으로 맞춰야 깔끔해 보여요.',
        code: `.page { padding: 96px 24px; background: #fff; color: #111; }
.title { font-size: 28px; font-weight: 500; letter-spacing: -0.02em; }
.rule { width: 32px; height: 1px; background: #111; margin: 24px 0; }
.link { color: #111; border-bottom: 1px solid #111; }`,
        preview: (
            <div className="ug-s-bg ug-s-min">
                <div className="ug-s-min-title">Studio</div>
                <div className="ug-s-min-rule" />
                <div className="ug-line" style={{ width: 80 }} />
                <div className="ug-line" style={{ width: 52 }} />
                <div className="ug-s-min-link">
                    더 보기 <ArrowRight size={9} />
                </div>
            </div>
        ),
    },
    {
        id: 'style-swiss',
        group: '스타일',
        name: '스위스 스타일 (그리드)',
        en: 'Swiss style / Grid',
        aka: ['International Typographic Style', '그리드 디자인', '스위스 디자인'],
        summary: '보이지 않는 칸(그리드)에 글과 도형을 딱딱 맞춰 놓는 스타일이에요. 큰 글자와 한 가지 강조색이 특징이에요.',
        when: '정보가 많아도 질서 있게 보여야 하는 포스터·문서·대시보드.',
        tip: '그리드 칸 수(12칸 등)와 간격을 먼저 정하고, 모든 요소를 그 칸에 맞추면 돼요.',
        code: `.grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  column-gap: 16px;
}
.headline { grid-column: 1 / span 8; font-size: 64px; font-weight: 700; }
.note { grid-column: 9 / span 4; }
.mark { background: #e11d48; aspect-ratio: 1; }`,
        preview: (
            <div className="ug-s-bg ug-s-swiss">
                <div className="ug-s-swiss-big">Aa</div>
                <div className="ug-s-swiss-mark" />
                <div className="ug-s-swiss-lines">
                    <div className="ug-line strong" style={{ width: 100 }} />
                    <div className="ug-line" style={{ width: 66 }} />
                </div>
            </div>
        ),
    },
    {
        id: 'style-memphis',
        group: '스타일',
        name: '멤피스 스타일',
        en: 'Memphis design',
        aka: ['멤피스', '80년대 팝 스타일'],
        summary: '알록달록한 도형, 물결선, 점 무늬를 아무렇게나 흩뿌린 듯한 80년대 풍 스타일이에요. 굵은 검은 테두리가 어울려요.',
        when: '재미있고 발랄한 이벤트 페이지·어린이·패션 브랜드.',
        tip: '색과 도형을 너무 많이 쓰면 정신없어요. 장식은 가장자리에 두고 글은 깨끗한 면 위에 놓으세요.',
        code: `.memphis { background: #fde68a; }
.card {
  background: #fff;
  border: 3px solid #111;
  box-shadow: 6px 6px 0 #ec4899;
}
.triangle {
  border-left: 14px solid transparent;
  border-right: 14px solid transparent;
  border-bottom: 24px solid #14b8a6;
}
.dots { background: radial-gradient(#111 1.5px, transparent 2px) 0 0 / 8px 8px; }`,
        preview: (
            <div className="ug-s-bg ug-s-memp">
                <span className="ug-s-memp-tri" />
                <span className="ug-s-memp-ring" />
                <span className="ug-s-memp-dots" />
                <svg className="ug-s-memp-wave" viewBox="0 0 60 12" width="60" height="12" aria-hidden="true">
                    <path d="M2 6 Q9 -1 16 6 T30 6 T44 6 T58 6" fill="none" stroke="#111" strokeWidth="2.5" />
                </svg>
                <div className="ug-s-memp-card">WOW!</div>
            </div>
        ),
    },
    {
        id: 'style-cyberpunk-neon',
        group: '스타일',
        name: '사이버펑크 네온',
        en: 'Cyberpunk neon',
        aka: ['Cyberpunk', '네온 시티', '글리치 스타일'],
        summary: '어두운 밤 도시에 분홍·청록 네온 불빛이 번지는 미래 풍 스타일이에요. 글자가 가끔 지직거리는 글리치 효과를 써요.',
        when: '게임·음악·기술 행사처럼 강하고 미래적인 인상을 주고 싶을 때.',
        tip: '네온은 어두운 배경에서만 살아요. 글리치는 아주 잠깐만 보여야 눈이 안 아파요. 미리보기의 지직거림은 한 바퀴 중 짧은 순간에만 나와요.',
        code: `.cyber { background: #0a0618; color: #22d3ee; }
.title {
  font-weight: 800;
  text-shadow: 2px 0 #f0abfc, -2px 0 #22d3ee, 0 0 12px #d946ef;
}
.glitch { animation: glitch 3s steps(1) infinite; }
@keyframes glitch {
  92% { transform: translate(-2px, 1px) skewX(8deg); }
  96% { transform: translate(2px, -1px); }
}`,
        preview: (
            <div className="ug-s-bg ug-s-cyb">
                <div className="ug-s-cyb-grid" />
                <div className="ug-s-cyb-title">NEON</div>
                <div className="ug-s-cyb-sub">CITY 2077</div>
                <div className="ug-s-cyb-bar" />
            </div>
        ),
    },
    {
        id: 'style-aurora',
        group: '스타일',
        name: '오로라 배경',
        en: 'Aurora background',
        aka: ['Aurora UI', '오로라 그라데이션', '북극광 배경'],
        summary: '어두운 밤하늘에 초록·보라 빛이 천천히 일렁이는 배경이에요. 흐릿한 색 덩어리를 겹쳐서 만들어요.',
        when: '서비스 소개 첫 화면(히어로)이나 로그인 화면 뒤 배경으로 분위기를 낼 때.',
        tip: '움직임이 크면 글자가 안 읽혀요. 아주 느리게, 글 뒤에는 어두운 막을 한 겹 깔아 주세요.',
        code: `.aurora { position: relative; background: #070b1e; overflow: hidden; }
.aurora::before {
  content: '';
  position: absolute; inset: -20%;
  background:
    radial-gradient(40% 50% at 30% 40%, #34d399aa, transparent),
    radial-gradient(40% 50% at 70% 50%, #8b5cf6aa, transparent);
  filter: blur(30px);
  animation: drift 12s ease-in-out infinite alternate;
}
@keyframes drift { to { transform: translateX(10%) rotate(8deg); } }`,
        preview: (
            <div className="ug-s-bg ug-s-aur">
                <span className="ug-s-aur-blob a" />
                <span className="ug-s-aur-blob b" />
                <span className="ug-s-aur-blob c" />
                <span className="ug-s-aur-star" style={{ left: 30, top: 20 }} />
                <span className="ug-s-aur-star" style={{ left: 120, top: 14 }} />
                <span className="ug-s-aur-star" style={{ left: 180, top: 40 }} />
                <div className="ug-s-aur-hill" />
            </div>
        ),
    },
    {
        id: 'style-isometric',
        group: '스타일',
        name: '아이소메트릭',
        en: 'Isometric',
        aka: ['등각 투영', '아이소 스타일', '2.5D'],
        summary: '위에서 비스듬히 내려다본 것처럼 입체 상자를 그리는 스타일이에요. 멀어져도 크기가 안 줄어서 블록 장난감 같아요.',
        when: '서버·도시·물류 같은 구조를 설명하는 일러스트, 게임 화면.',
        tip: '윗면·왼쪽·오른쪽 세 면의 밝기를 다르게 칠하면 입체로 보여요. 보통 윗면이 가장 밝아요.',
        code: `.iso-wrap { transform: rotateX(60deg) rotateZ(-45deg); transform-style: preserve-3d; }
.iso-cube { width: 60px; height: 60px; background: #3b82f6; }
/* 또는 SVG: 마름모 윗면 + 두 옆면 */
/* <polygon points="30,0 60,15 30,30 0,15" fill="#93c5fd"/> */`,
        preview: (
            <div className="ug-s-bg ug-s-iso">
                <svg viewBox="0 0 220 160" width="220" height="160" aria-hidden="true">
                    <polygon className="ug-s-iso-floor" points="110,98 158,122 110,146 62,122" />
                    <g>
                        <polygon fill="#60a5fa" points="110,86 134,100 110,114 86,100" />
                        <polygon fill="#2563eb" points="86,100 110,114 110,138 86,124" />
                        <polygon fill="#1d4ed8" points="110,114 134,100 134,124 110,138" />
                    </g>
                    <g className="ug-s-iso-top">
                        <polygon fill="#fde68a" points="110,62 134,76 110,90 86,76" />
                        <polygon fill="#f59e0b" points="86,76 110,90 110,114 86,100" />
                        <polygon fill="#d97706" points="110,90 134,76 134,100 110,114" />
                    </g>
                </svg>
            </div>
        ),
    },
    {
        id: 'style-pixel-art',
        group: '스타일',
        name: '픽셀 아트',
        en: 'Pixel art',
        aka: ['8비트 스타일', '도트 그래픽', 'Retro game'],
        summary: '네모난 점(픽셀)을 하나하나 찍어서 그림을 만드는 옛날 게임 스타일이에요. 모서리가 계단처럼 보여요.',
        when: '레트로 게임·이벤트·귀여운 캐릭터 느낌을 줄 때.',
        tip: '이미지를 늘릴 때 image-rendering: pixelated를 주지 않으면 흐릿하게 뭉개져요.',
        code: `.pixel-img { image-rendering: pixelated; }
.pixel-btn {
  font-family: monospace;
  border: 0;
  background: #ef4444;
  color: #fff;
  /* 둥근 모서리 대신 계단 모양 테두리 */
  box-shadow: 0 -4px 0 0 #ef4444, 0 4px 0 0 #ef4444,
    -4px 0 0 0 #ef4444, 4px 0 0 0 #ef4444;
}
.sprite { animation: hop .6s steps(2) infinite; }`,
        preview: (
            <div className="ug-s-bg ug-s-pix">
                <svg
                    className="ug-s-pix-heart"
                    viewBox="0 0 8 7"
                    width="56"
                    height="49"
                    shapeRendering="crispEdges"
                    aria-hidden="true"
                >
                    {PIXEL_HEART.map((row, y) =>
                        row
                            .split('')
                            .map((c, x) =>
                                c === '1' ? (
                                    <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#ef4444" />
                                ) : null,
                            ),
                    )}
                </svg>
                <div className="ug-s-pix-btn">START</div>
            </div>
        ),
    },
    {
        id: 'style-bauhaus',
        group: '스타일',
        name: '바우하우스',
        en: 'Bauhaus',
        aka: ['바우하우스 스타일', '기하학 도형 디자인'],
        summary: '동그라미·네모·세모 같은 기본 도형과 빨강·파랑·노랑 세 가지 원색으로 만드는 스타일이에요.',
        when: '단순하지만 힘 있는 포스터·표지·소개 화면.',
        tip: '도형은 크게, 색은 세 가지 원색과 검정·크림색으로만 제한하면 바우하우스 느낌이 나요.',
        code: `.bauhaus { background: #f2e8d5; }
.circle   { width: 60px; height: 60px; border-radius: 50%; background: #d62d20; }
.square   { width: 60px; height: 60px; background: #1f4e9c; }
.triangle { width: 60px; height: 60px; background: #f2b705;
  clip-path: polygon(50% 0, 100% 100%, 0 100%); }`,
        preview: (
            <div className="ug-s-bg ug-s-bau">
                <span className="ug-s-bau-circle" />
                <span className="ug-s-bau-square" />
                <span className="ug-s-bau-tri" />
                <span className="ug-s-bau-bar" />
            </div>
        ),
    },
    /* ───── 효과 (추가) ───── */
    {
        id: 'style-elevation-levels',
        group: '효과',
        name: '그림자 높이 단계',
        en: 'Elevation levels',
        aka: ['Shadow scale', '엘리베이션', '그림자 단계표'],
        summary: '그림자를 낮음·중간·높음처럼 몇 단계로 미리 정해 두는 방법이에요. 높이 뜬 것일수록 그림자가 크고 퍼져요.',
        when: '카드는 낮게, 메뉴는 중간, 모달(팝업)은 높게처럼 겹치는 순서를 보여 줄 때.',
        tip: '그림자 값을 변수(--shadow-1, --shadow-2 …)로 만들어 두면 화면마다 일정하게 쓸 수 있어요.',
        code: `:root {
  --shadow-1: 0 1px 2px rgba(0,0,0,.12);
  --shadow-2: 0 4px 8px rgba(0,0,0,.14);
  --shadow-3: 0 12px 24px rgba(0,0,0,.18);
}
.card { box-shadow: var(--shadow-1); }
.menu { box-shadow: var(--shadow-2); }
.modal { box-shadow: var(--shadow-3); }`,
        preview: (
            <div className="ug-s-bg ug-s-elev">
                <div className="ug-s-elev-card l1" style={{ animationDelay: '0s' }}>
                    <span className="ug-s-lbl">1</span>
                </div>
                <div className="ug-s-elev-card l2" style={{ animationDelay: '1.4s' }}>
                    <span className="ug-s-lbl">2</span>
                </div>
                <div className="ug-s-elev-card l3" style={{ animationDelay: '2.8s' }}>
                    <span className="ug-s-lbl">3</span>
                </div>
            </div>
        ),
    },
    {
        id: 'style-inner-shadow',
        group: '효과',
        name: '안쪽 그림자',
        en: 'Inner shadow',
        aka: ['Inset shadow', '오목 효과', 'box-shadow inset'],
        summary: '상자 안쪽에 드리운 그림자예요. 표면이 쏙 들어간 것처럼 보여서 입력칸이나 스위치 홈에 잘 어울려요.',
        when: '입력창·눌린 버튼·슬라이더 길처럼 "파인 곳"을 표현할 때.',
        tip: 'inset 그림자는 바깥 그림자와 함께 쓸 수 있어요. 쉼표로 이어 쓰면 돼요.',
        code: `.input {
  background: #eef1f5;
  border-radius: 8px;
  box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.25);
}
.input:focus { box-shadow: inset 0 2px 5px rgba(0,0,0,.25), 0 0 0 2px #3b82f6; }`,
        preview: (
            <div className="ug-s-bg ug-s-insh">
                <div className="ug-s-insh-well">
                    <span className="ug-s-sub">검색어를 쓰세요</span>
                </div>
                <div className="ug-s-insh-track">
                    <span className="ug-s-insh-knob" />
                </div>
            </div>
        ),
    },
    {
        id: 'style-gradient-border',
        group: '효과',
        name: '그라데이션 테두리',
        en: 'Gradient border',
        aka: ['Rainbow border', '색 번지는 테두리'],
        summary: '테두리 선이 한 가지 색이 아니라 여러 색으로 서서히 변하는 효과예요. 배경을 두 겹 깔아서 만들어요.',
        when: '요금제의 추천 카드, 프로필 사진 테두리처럼 눈에 띄게 만들고 싶을 때.',
        tip: 'border-image는 둥근 모서리와 같이 못 써요. 배경 두 겹(padding-box / border-box) 방법을 쓰세요.',
        code: `.gradient-border {
  border: 3px solid transparent;
  border-radius: 14px;
  background:
    linear-gradient(#fff, #fff) padding-box,
    linear-gradient(90deg, #6366f1, #ec4899, #f59e0b) border-box;
}`,
        preview: (
            <div className="ug-s-bg ug-s-gbd">
                <div className="ug-s-gbd-card">
                    <span className="ug-s-lbl">추천 요금제</span>
                    <div className="ug-line" style={{ width: '85%' }} />
                    <div className="ug-line" style={{ width: '55%' }} />
                </div>
            </div>
        ),
    },
    {
        id: 'style-pattern-bg',
        group: '효과',
        name: '무늬 배경 (점·격자)',
        en: 'Pattern background',
        aka: ['Dot grid', '도트 배경', '모눈 배경'],
        summary: '이미지 파일 없이 CSS만으로 점이나 모눈 무늬를 깔아 주는 배경이에요. 가볍고 어떤 크기에도 맞아요.',
        when: '노트·캔버스·에디터 화면처럼 칸 느낌이 필요한 배경, 심심한 빈 화면을 채울 때.',
        tip: '무늬 색은 배경과 아주 조금만 다르게 하세요. 진하면 글이 안 읽혀요.',
        code: `.dots {
  background: radial-gradient(#cbd5e1 1px, transparent 1.5px) 0 0 / 12px 12px;
}
.grid {
  background-image:
    linear-gradient(#e2e8f0 1px, transparent 1px),
    linear-gradient(90deg, #e2e8f0 1px, transparent 1px);
  background-size: 16px 16px;
}`,
        preview: (
            <div className="ug-s-bg ug-s-pat">
                <div className="ug-s-pat-card">
                    <span className="ug-s-lbl">모눈 노트</span>
                </div>
            </div>
        ),
    },
    {
        id: 'style-spotlight',
        group: '효과',
        name: '스포트라이트',
        en: 'Spotlight / Cursor glow',
        aka: ['커서 따라 빛', 'Radial glow hover', '손전등 효과'],
        summary: '마우스가 있는 곳만 손전등으로 비추듯 은은하게 밝아지는 효과예요. 카드마다 빛이 따라 움직여요.',
        when: '기능 소개 카드 모음, 어두운 배경의 랜딩 페이지.',
        tip: '마우스 위치는 JS로 CSS 변수(--x, --y)에 담아 radial-gradient의 중심에 쓰면 돼요.',
        code: `.card { position: relative; background: #111827; }
.card::after {
  content: '';
  position: absolute; inset: 0;
  background: radial-gradient(
    120px circle at var(--x) var(--y),
    rgba(255, 255, 255, 0.18), transparent 70%
  );
  pointer-events: none;
}`,
        preview: (
            <div className="ug-s-bg ug-s-spot">
                <div className="ug-s-spot-grid">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                </div>
                <div className="ug-s-spot-mover">
                    <span className="ug-s-spot-light" />
                    <div className="ug-cursor" style={{ left: 0, top: 0 }} />
                </div>
            </div>
        ),
    },
    {
        id: 'style-shimmer-border',
        group: '효과',
        name: '빛이 도는 테두리',
        en: 'Shimmer border',
        aka: ['Border beam', '회전 테두리 빛', 'Conic gradient border'],
        summary: '카드 테두리를 따라 밝은 빛 한 줄기가 빙글빙글 도는 효과예요. 큰 도형을 돌리고 안쪽을 덮어서 만들어요.',
        when: '"새 기능", "프로" 같은 배지·카드를 은근히 반짝여 주목시킬 때.',
        tip: '빛이 도는 영역은 overflow: hidden으로 잘라야 해요. 너무 빠르면 정신 사나우니 3~6초에 한 바퀴가 좋아요.',
        code: `.shimmer { position: relative; overflow: hidden; border-radius: 12px; }
.shimmer::before {
  content: '';
  position: absolute; inset: -50%;
  background: conic-gradient(from 0deg, transparent 70%, #38bdf8, transparent);
  animation: spin 4s linear infinite;
}
.shimmer > .body { position: absolute; inset: 2px; border-radius: 10px; background: #0f172a; }
@keyframes spin { to { transform: rotate(360deg); } }`,
        preview: (
            <div className="ug-s-bg ug-s-shim">
                <div className="ug-s-shim-ring">
                    <div className="ug-s-shim-body">
                        <span className="ug-s-lbl">PRO</span>
                        <div className="ug-line" style={{ width: 60 }} />
                    </div>
                </div>
            </div>
        ),
    },
]
