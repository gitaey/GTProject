import { Moon, Plus, Power, Sun } from 'lucide-react'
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
]
