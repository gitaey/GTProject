import type { CSSProperties } from 'react'
import { ArrowRight, Check, Moon, Sun, X } from 'lucide-react'
import type { GuideEntry } from '../types'

/* ── 미리보기 조각 ── */

function vars(v: Record<string, string | number>): CSSProperties {
    return v as CSSProperties
}

interface HuePickerProps {
    /** 기준 색에서 몇 도 떨어진 색을 고르는지 */
    offsets: number[]
    labels: string[]
    caption: string
    className?: string
}

/** 색상환 위에서 기준 색을 돌리면 함께 움직이는 점들과 견본 */
function HuePicker({ offsets, labels, caption, className }: HuePickerProps) {
    return (
        <div className={className ? `ug-co-hue ${className}` : 'ug-co-hue'}>
            <div className="ug-co-wheel">
                {offsets.map((o) => (
                    <span key={o} className="ug-co-pt" style={vars({ '--o': o })} />
                ))}
            </div>
            <div className="ug-co-sws">
                {offsets.map((o, i) => (
                    <div key={o} className="ug-co-sw" style={vars({ '--o': o })}>
                        {labels[i]}
                    </div>
                ))}
            </div>
            <div className="ug-co-cap">{caption}</div>
        </div>
    )
}

const GRAYS = ['#f8fafc', '#f1f5f9', '#e2e8f0', '#cbd5e1', '#94a3b8', '#64748b', '#475569', '#334155', '#1e293b', '#0f172a']
const GRAY_NUMS = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900']
const MONO_L = ['88%', '74%', '60%', '46%', '32%']
const PV_HUES = [350, 20, 150, 220]
const OK_HUES = [30, 90, 150, 210, 270, 330]

/* ── 용어 목록 ── */

export const COLOR_ENTRIES: GuideEntry[] = [
    /* ───── 배색 ───── */
    {
        id: 'color-complementary',
        group: '배색',
        name: '보색 배색',
        en: 'Complementary colors',
        aka: ['보색', '반대색', '대비 배색'],
        summary:
            '색상환(색을 동그랗게 늘어놓은 그림)에서 정반대 자리에 있는 두 색이에요. 파랑과 주황처럼 서로를 더 또렷하게 보이게 해요.',
        when: '눈에 확 띄어야 하는 버튼·배지처럼 한 곳만 강조하고 싶을 때. 배경은 한 색, 강조할 곳만 반대색으로 칠해요.',
        tip: '두 색을 같은 크기로 크게 칠하면 눈이 아파요. 한쪽은 넓게, 다른 쪽은 작게 쓰는 게 좋아요.',
        code: `:root {
  --base: hsl(220 80% 55%);       /* 파랑 */
  --comp: hsl(40 80% 55%);        /* 220 + 180 = 400 → 40 (주황) */
}

/* 보색 = 색상(hue) 값에 180 을 더한다 */
.cta { background: hsl(calc(220 + 180) 80% 55%); }`,
        preview: <HuePicker offsets={[0, 180]} labels={['기준 색', '반대 색']} caption="마주 보는 색 = 보색" />,
    },
    {
        id: 'color-analogous',
        group: '배색',
        name: '유사색 배색',
        en: 'Analogous colors',
        aka: ['인접색', '이웃색', '비슷한 색 배색'],
        summary: '색상환에서 나란히 붙어 있는 이웃 색끼리 쓰는 방법이에요. 파랑·청록·초록처럼 자연스럽고 편안해요.',
        when: '차분하고 부드러운 분위기를 낼 때. 배너 배경, 일러스트, 그래프처럼 색이 여러 개 필요하지만 튀면 안 될 때.',
        tip: '색이 너무 비슷하면 구분이 안 돼요. 밝기를 조금씩 다르게 하면 글자나 경계가 또렷해져요.',
        code: `/* 기준 색상 ±30도 */
:root {
  --a1: hsl(190 70% 50%);
  --a2: hsl(220 70% 50%);   /* 기준 */
  --a3: hsl(250 70% 50%);
}`,
        preview: <HuePicker offsets={[-30, 0, 30]} labels={['이웃 1', '기준 색', '이웃 2']} caption="나란히 붙은 색 = 유사색" />,
    },
    {
        id: 'color-monochromatic',
        group: '배색',
        name: '단색 배색',
        en: 'Monochromatic',
        aka: ['모노크로매틱', '한 색 배색', '톤온톤'],
        summary: '색은 하나만 쓰고 밝기(명도)만 바꿔서 여러 칸을 칠하는 방법이에요. 실패하기 어려운 안전한 배색이에요.',
        when: '깔끔하고 통일감 있는 화면. 버튼·카드·배경을 한 색의 밝고 어두운 단계로 나눌 때.',
        tip: '"톤온톤"은 같은 색의 밝기만 다르게 겹치는 것, "톤인톤"은 밝기·진하기(톤)는 같고 색만 다른 것이에요.',
        code: `:root { --h: 220; }

.step-1 { background: hsl(var(--h) 70% 88%); }
.step-2 { background: hsl(var(--h) 70% 74%); }
.step-3 { background: hsl(var(--h) 70% 60%); }
.step-4 { background: hsl(var(--h) 70% 46%); }
.step-5 { background: hsl(var(--h) 70% 32%); }`,
        preview: (
            <div className="ug-co-hue">
                <div className="ug-co-row">
                    {MONO_L.map((l, i) => (
                        <span key={l} className="ug-co-mbar" style={vars({ '--l': l, '--i': i })} />
                    ))}
                </div>
                <div className="ug-co-cap">색은 하나, 밝기만 다르게</div>
            </div>
        ),
    },
    {
        id: 'color-triadic',
        group: '배색',
        name: '삼각 배색',
        en: 'Triadic colors',
        aka: ['트라이어딕', '3색 배색', '삼색 조화'],
        summary: '색상환을 삼등분한 자리, 즉 서로 120도씩 떨어진 세 색을 함께 쓰는 방법이에요. 알록달록하지만 균형이 잡혀요.',
        when: '어린이용 서비스, 놀이 같은 분위기, 카테고리를 세 가지 색으로 구분할 때.',
        tip: '세 색을 모두 진하게 쓰면 정신없어요. 한 색을 주로 쓰고 나머지 둘은 조금만 곁들이세요.',
        code: `:root {
  --c1: hsl(0 75% 55%);     /* 빨강 */
  --c2: hsl(120 75% 45%);   /* +120 초록 */
  --c3: hsl(240 75% 60%);   /* +240 파랑 */
}`,
        preview: <HuePicker offsets={[0, 120, 240]} labels={['색 1', '색 2', '색 3']} caption="3등분한 자리 = 삼각 배색" />,
    },
    {
        id: 'color-60-30-10',
        group: '배색',
        name: '60-30-10 규칙',
        en: '60-30-10 rule',
        aka: ['색 비율 규칙', '6:3:1 법칙', '배색 비율'],
        summary: '화면의 60%는 바탕색, 30%는 보조색, 10%는 강조색으로 칠하는 규칙이에요. 비율만 지켜도 정돈돼 보여요.',
        when: '색을 어떻게 나눠 쓸지 모를 때. 웹사이트·앱·인테리어 어디에든 쓰는 공식이에요.',
        tip: '강조색을 10%보다 많이 쓰면 강조가 안 돼요. 아껴 쓸수록 눈에 띄어요.',
        code: `:root {
  --bg: #f1f5f9;        /* 60%  바탕 */
  --secondary: #6366f1; /* 30%  보조 */
  --accent: #f59e0b;    /* 10%  강조 */
}
body { background: var(--bg); }
.sidebar { background: var(--secondary); }
.cta { background: var(--accent); }`,
        preview: (
            <div className="ug-co-scene">
                <div className="ug-co-prop">
                    <span className="ug-co-seg" style={vars({ width: '60%', background: '#e2e8f0', color: '#475569', '--i': 0 })}>
                        60%
                    </span>
                    <span className="ug-co-seg" style={vars({ width: '30%', background: '#6366f1', color: '#fff', '--i': 1 })}>
                        30%
                    </span>
                    <span className="ug-co-seg" style={vars({ width: '10%', background: '#f59e0b', color: '#fff', '--i': 2 })}>
                        10%
                    </span>
                </div>
                <div className="ug-co-ui">
                    <span className="side" />
                    <span className="ln" style={{ top: 12, width: 70 }} />
                    <span className="ln" style={{ top: 22, width: 50 }} />
                    <span className="ln" style={{ top: 32, width: 60 }} />
                    <span className="btn" />
                </div>
            </div>
        ),
    },

    /* ───── 역할 ───── */
    {
        id: 'color-roles',
        group: '역할',
        name: '주조색 · 보조색 · 강조색',
        en: 'Primary / Secondary / Accent',
        aka: ['메인 컬러', '서브 컬러', '포인트 컬러', 'Brand color', '브랜드 색'],
        summary: '화면의 색에 역할을 나눠요. 주조색은 대표 얼굴, 보조색은 이를 받쳐 주는 색, 강조색은 "여기 눌러!" 하고 부르는 색이에요.',
        when: '디자인 시스템을 만들 때. 어떤 색을 어디에 쓸지 미리 정해 두면 화면마다 색이 흔들리지 않아요.',
        tip: '강조색은 버튼처럼 꼭 눌러야 하는 곳에만 쓰세요. 여기저기 쓰면 어디가 중요한지 알 수 없어요.',
        code: `:root {
  --primary: #4f46e5;    /* 헤더·로고 */
  --secondary: #e0e7ff;  /* 카드·배경 */
  --accent: #f59e0b;     /* 구매·가입 버튼 */
}
.header { background: var(--primary); }
.card { background: var(--secondary); }
.cta { background: var(--accent); }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-co-bar" />
                <div className="ug-co-card">
                    <span className="ln" style={{ top: 10, width: 60 }} />
                    <span className="ln" style={{ top: 20, width: 44 }} />
                    <span className="ln" style={{ top: 30, width: 52 }} />
                </div>
                <div className="ug-co-cta" />
                <span className="ug-co-tag" style={vars({ right: 8, top: 4, '--i': 0 })}>
                    주조색
                </span>
                <span className="ug-co-tag" style={vars({ left: 80, top: 44, '--i': 1 })}>
                    보조색
                </span>
                <span className="ug-co-tag" style={vars({ left: 72, top: 94, '--i': 2 })}>
                    강조색
                </span>
            </div>
        ),
    },
    {
        id: 'color-semantic',
        group: '역할',
        name: '시맨틱 컬러',
        en: 'Semantic colors',
        aka: ['상태 색', '의미 색', 'Status colors', '피드백 컬러'],
        summary: '색 자체가 뜻을 가진 약속이에요. 초록은 성공, 노랑·주황은 주의, 빨강은 위험, 파랑은 안내로 많이 써요.',
        when: '저장 성공 메시지, 입력 오류, 경고 안내처럼 결과를 알려 줄 때. 어느 나라 사용자든 금방 알아봐요.',
        tip: '색만으로 뜻을 전하지 마세요. 색을 못 구분하는 사람도 있어서 아이콘이나 글자를 꼭 같이 써야 해요.',
        code: `:root {
  --success: #16a34a;
  --warning: #d97706;
  --danger:  #dc2626;
  --info:    #2563eb;
}
.alert.success { background: #dcfce7; border-left: 4px solid var(--success); }
.alert.danger  { background: #fee2e2; border-left: 4px solid var(--danger); }`,
        preview: (
            <div className="ug-co-scene">
                <div className="ug-co-pills">
                    <span className="ug-co-pill ok" style={vars({ '--i': 0 })}>
                        성공
                    </span>
                    <span className="ug-co-pill warn" style={vars({ '--i': 1 })}>
                        주의
                    </span>
                    <span className="ug-co-pill bad" style={vars({ '--i': 2 })}>
                        위험
                    </span>
                    <span className="ug-co-pill info" style={vars({ '--i': 3 })}>
                        안내
                    </span>
                </div>
                <div className="ug-co-msgs">
                    <div className="ug-co-msg ok" style={vars({ '--i': 0 })}>
                        저장했어요
                    </div>
                    <div className="ug-co-msg warn" style={vars({ '--i': 1 })}>
                        곧 만료돼요
                    </div>
                    <div className="ug-co-msg bad" style={vars({ '--i': 2 })}>
                        지울 수 없어요
                    </div>
                    <div className="ug-co-msg info" style={vars({ '--i': 3 })}>
                        새 소식이 있어요
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'color-neutral-scale',
        group: '역할',
        name: '중립색 · 회색 단계',
        en: 'Neutral scale',
        aka: ['그레이 스케일', 'Gray scale', '무채색 팔레트', '50~900 단계'],
        summary: '색깔 없는 회색을 가장 밝은 50부터 가장 어두운 900까지 10단계로 미리 만들어 둔 줄이에요. 글자·선·배경은 대부분 이 회색으로 칠해요.',
        when: '글자색, 테두리, 카드 배경, 비활성 버튼처럼 화면의 거의 모든 곳. 강조색보다 훨씬 많이 쓰여요.',
        tip: '숫자가 클수록 어두워요. 보통 본문 글자는 700~900, 테두리는 200~300, 배경은 50~100을 써요.',
        code: `:root {
  --gray-50:  #f8fafc;
  --gray-100: #f1f5f9;
  --gray-200: #e2e8f0;
  --gray-500: #64748b;
  --gray-900: #0f172a;
}
body { color: var(--gray-900); background: var(--gray-50); }
.divider { border-color: var(--gray-200); }`,
        preview: (
            <div className="ug-co-scene">
                <div className="ug-co-gray">
                    {GRAYS.map((c, i) => (
                        <span key={c} className="ug-co-step" style={vars({ background: c, '--i': i })} />
                    ))}
                </div>
                <div className="ug-co-nums">
                    {GRAY_NUMS.map((n) => (
                        <span key={n}>{n}</span>
                    ))}
                </div>
                <div className="ug-co-cap">밝은 50 → 어두운 900</div>
            </div>
        ),
    },
    {
        id: 'color-contrast',
        group: '역할',
        name: '명도 대비 · 접근성 대비',
        en: 'Contrast ratio (WCAG)',
        aka: ['색 대비', 'Color contrast', 'WCAG AA', '대비율 4.5:1'],
        summary: '글자색과 배경색의 밝기 차이예요. 차이가 작으면 흐릿해서 읽기 어렵고, 클수록 또렷해요. 숫자로 재서 4.5 : 1 이상이면 합격이에요.',
        when: '모든 글자와 아이콘. 특히 연한 회색 글자, 사진 위 글자, 버튼 안 글자를 확인할 때.',
        tip: '큰 글자(18px 이상 굵게)는 3 : 1 이상이면 돼요. 브라우저 개발자 도구의 색 선택기에서 대비율을 바로 볼 수 있어요.',
        code: `/* ✕ 대비 약 1.5 : 1 — 읽기 어려움 */
.bad  { color: #cbd5e1; background: #f1f5f9; }

/* ✓ 대비 약 16 : 1 — 잘 읽힘 */
.good { color: #0f172a; background: #f1f5f9; }

/* 기준(WCAG AA) 본문 4.5:1 / 큰 글자 3:1 */`,
        preview: (
            <div className="ug-co-scene">
                <div className="ug-co-cbox">
                    <span className="ug-co-ctext fail">읽기 어려워요</span>
                    <span className="ug-co-ctext pass">잘 읽혀요</span>
                    <span className="ug-co-cbadge fail">
                        <X size={8} /> 1.5 : 1 불합격
                    </span>
                    <span className="ug-co-cbadge pass">
                        <Check size={8} /> 16 : 1 합격
                    </span>
                </div>
                <div className="ug-co-cap">기준 4.5 : 1 이상</div>
            </div>
        ),
    },
    {
        id: 'color-state',
        group: '역할',
        name: '상태 색',
        en: 'State colors (hover / pressed)',
        aka: ['호버 색', '눌림 색', 'Interaction colors', '인터랙션 컬러'],
        summary: '같은 버튼도 마우스를 올리면 조금 진해지고, 누르면 더 진해져요. 상태마다 색을 한 단계씩 어둡게 약속해 두는 것이에요.',
        when: '버튼·링크·목록 줄처럼 누를 수 있는 모든 것. 색이 변하면 "눌러도 되는구나" 하고 사용자가 알아요.',
        tip: '단계는 보통 기본 → 호버(약간 진하게) → 눌림(더 진하게). 비활성은 색을 옅게 하고 눌리지 않게 해요.',
        code: `.btn          { background: #6366f1; }
.btn:hover    { background: #4f46e5; }  /* 한 단계 진하게 */
.btn:active   { background: #3730a3; transform: scale(.97); }
.btn:disabled { background: #c7d2fe; cursor: not-allowed; }`,
        preview: (
            <div className="ug-co-scene">
                <div className="ug-co-sbtn">저장</div>
                <div className="ug-co-states">
                    <div className="ug-co-state" style={vars({ '--i': 0 })}>
                        <i style={{ background: '#6366f1' }} />
                        기본
                    </div>
                    <div className="ug-co-state" style={vars({ '--i': 1 })}>
                        <i style={{ background: '#4f46e5' }} />
                        올림
                    </div>
                    <div className="ug-co-state" style={vars({ '--i': 2 })}>
                        <i style={{ background: '#3730a3' }} />
                        누름
                    </div>
                </div>
            </div>
        ),
    },

    /* ───── 표현 ───── */
    {
        id: 'color-hsl',
        group: '표현',
        name: 'HSL (색상 · 채도 · 명도)',
        en: 'HSL / Hue Saturation Lightness',
        aka: ['색상환 숫자', 'H·S·L 슬라이더', 'hsl()', '사람 친화적 색 표기'],
        summary: '색을 세 숫자로 말해요. 색상(H)은 무슨 색인지 0~360도, 채도(S)는 얼마나 선명한지, 명도(L)는 얼마나 밝은지예요.',
        when: '비슷한 색을 여러 개 만들 때. #4f46e5 같은 코드보다 "조금 더 밝게"를 숫자 하나로 바꿀 수 있어 편해요.',
        tip: '채도를 0으로 하면 회색이 되고, 명도를 0이면 검정, 100이면 흰색이에요.',
        code: `.swatch { background: hsl(220 80% 50%); }
/*                       색상 채도 명도 */

.hover  { background: hsl(220 80% 42%); } /* 명도만 낮추면 진해짐 */
.muted  { background: hsl(220 20% 50%); } /* 채도만 낮추면 탁해짐 */`,
        preview: (
            <div className="ug-co-hsl">
                <div className="ug-co-hswatch" />
                <div className="ug-co-sl h" style={{ top: 64 }}>
                    <b>H</b>
                    <span className="track" />
                    <span className="knob" />
                </div>
                <div className="ug-co-sl s" style={{ top: 88 }}>
                    <b>S</b>
                    <span className="track" />
                    <span className="knob" />
                </div>
                <div className="ug-co-sl l" style={{ top: 112 }}>
                    <b>L</b>
                    <span className="track" />
                    <span className="knob" />
                </div>
            </div>
        ),
    },
    {
        id: 'color-tint-shade',
        group: '표현',
        name: '틴트 · 셰이드',
        en: 'Tint / Shade / Tone',
        aka: ['밝은 톤', '어두운 톤', '색 섞기', 'color-mix'],
        summary: '원래 색에 흰색을 섞으면 밝고 부드러운 틴트, 검정을 섞으면 깊고 어두운 셰이드가 돼요. (회색을 섞으면 톤)',
        when: '한 색으로 배경(틴트)과 글자·테두리(셰이드)를 모두 만들 때. 색 하나로 팔레트가 완성돼요.',
        tip: 'CSS의 color-mix() 로 브라우저가 직접 섞어 줘요. 색을 하나만 정해도 나머지 단계를 코드로 만들 수 있어요.',
        code: `:root { --base: #3b82f6; }

.tint-2 { background: color-mix(in srgb, var(--base) 60%, white); }
.tint-1 { background: color-mix(in srgb, var(--base) 80%, white); }
.base   { background: var(--base); }
.shade-1 { background: color-mix(in srgb, var(--base) 80%, black); }
.shade-2 { background: color-mix(in srgb, var(--base) 60%, black); }`,
        preview: (
            <div className="ug-co-scene">
                <div className="ug-co-tints">
                    {[20, 40, 60, 80].map((p, i) => (
                        <span
                            key={`t${p}`}
                            className="ug-co-tint"
                            style={vars({ '--c': `color-mix(in srgb, #3b82f6 ${p}%, #ffffff)`, '--d': 4 - i })}
                        />
                    ))}
                    <span className="ug-co-tint base" style={vars({ '--c': '#3b82f6', '--d': 0 })} />
                    {[80, 60, 40, 20].map((p, i) => (
                        <span
                            key={`s${p}`}
                            className="ug-co-tint"
                            style={vars({ '--c': `color-mix(in srgb, #3b82f6 ${p}%, #000000)`, '--d': i + 1 })}
                        />
                    ))}
                </div>
                <div className="ug-co-tlabels">
                    <span>틴트 +흰색</span>
                    <span>원색</span>
                    <span>셰이드 +검정</span>
                </div>
            </div>
        ),
    },
    {
        id: 'color-gradient-types',
        group: '표현',
        name: '그라데이션 종류',
        en: 'Linear / Radial / Conic gradient',
        aka: ['선형 · 원형 · 원뿔', '색 번짐', 'Color blend', '그라디언트'],
        summary: '두 가지 이상의 색이 서서히 이어지는 것이에요. 한 방향으로 번지면 선형, 가운데서 퍼지면 원형, 시계처럼 돌며 바뀌면 원뿔이에요.',
        when: '버튼·배너 배경, 그래프 색, 반짝이는 느낌의 장식. 선형이 가장 흔하고 원뿔은 색상환·원형 차트에 써요.',
        tip: '색을 너무 멀리 잡으면 중간이 탁해져요. 이웃한 색끼리 이으면 깨끗하게 이어져요.',
        code: `.linear { background: linear-gradient(135deg, #f472b6, #6366f1); }

.radial { background: radial-gradient(circle at 30% 30%, #fde047, #be123c); }

.conic  { background: conic-gradient(from 0deg, #f43f5e, #22c55e, #3b82f6, #f43f5e); }`,
        preview: (
            <div className="ug-co-scene">
                <div className="ug-co-gbox">
                    <span className="ug-co-glayer lin" style={vars({ '--i': 0 })} />
                    <span className="ug-co-glayer rad" style={vars({ '--i': 1 })} />
                    <span className="ug-co-glayer con" style={vars({ '--i': 2 })} />
                </div>
                <div className="ug-co-glabels">
                    <span className="ug-co-glabel" style={vars({ '--i': 0 })}>
                        선형 linear
                    </span>
                    <span className="ug-co-glabel" style={vars({ '--i': 1 })}>
                        원형 radial
                    </span>
                    <span className="ug-co-glabel" style={vars({ '--i': 2 })}>
                        원뿔 conic
                    </span>
                </div>
            </div>
        ),
    },
    {
        id: 'color-theme-tokens',
        group: '표현',
        name: '테마 전환 · 디자인 토큰',
        en: 'Theming with design tokens',
        aka: ['색 변수', 'CSS 변수', 'Design token', 'Color token', '시맨틱 토큰'],
        summary: '색에 "--bg", "--text" 같은 이름을 붙여 두고, 화면은 이름으로만 색을 불러요. 이름 뒤의 값만 바꾸면 화면 전체 색이 한 번에 바뀌어요.',
        when: '라이트·다크 테마, 브랜드별 색 바꾸기. 색을 코드마다 직접 적지 않고 이름으로 쓰면 고치기 쉬워요.',
        tip: '이름은 색 이름(blue-500)보다 쓰임새(--bg, --text-muted)로 지으면 테마가 바뀌어도 이름이 맞아요.',
        code: `:root {
  --bg: #ffffff;
  --text: #1f2937;
  --accent: #4f46e5;
}
[data-theme='dark'] {
  --bg: #0f172a;      /* 이름은 같고 값만 다르다 */
  --text: #e2e8f0;
  --accent: #818cf8;
}
.card { background: var(--bg); color: var(--text); }`,
        preview: (
            <div className="ug-co-theme">
                <div className="ug-co-tokens">
                    <div className="ug-co-token">
                        <i style={{ background: 'var(--ug-co-bg)' }} />
                        --bg
                    </div>
                    <div className="ug-co-token">
                        <i style={{ background: 'var(--ug-co-fg)' }} />
                        --text
                    </div>
                    <div className="ug-co-token">
                        <i style={{ background: 'var(--ug-co-card)' }} />
                        --card
                    </div>
                    <div className="ug-co-token">
                        <i style={{ background: 'var(--ug-co-acc)' }} />
                        --accent
                    </div>
                </div>
                <ArrowRight className="ug-co-tarrow" size={12} />
                <div className="ug-co-tcard">
                    <span className="title">오늘 할 일</span>
                    <div className="box">
                        <span className="ln" style={{ top: 9, width: 52 }} />
                        <span className="ln" style={{ top: 19, width: 36 }} />
                    </div>
                    <span className="go" />
                </div>
                <div className="ug-co-cap">이름은 그대로, 값만 바뀌어요</div>
            </div>
        ),
    },
    {
        id: 'color-blind-safe',
        group: '표현',
        name: '색맹을 고려한 색 쓰기',
        en: 'Color-blind safe design',
        aka: ['색각 이상 배려', '색 + 모양', 'Not color alone', '색약 대응'],
        summary: '빨강과 초록을 구분하기 어려운 사람이 꽤 많아요. 색만으로 뜻을 전하지 않고 아이콘·글자·무늬를 함께 써서 누구나 알아보게 해요.',
        when: '성공/실패, 켜짐/꺼짐, 그래프의 선 구분처럼 색으로 뜻을 나누는 모든 곳.',
        tip: '화면을 흑백으로 바꿔 봐도 뜻이 구분되는지 확인해 보세요. 구분이 안 되면 모양을 추가하세요.',
        code: `<!-- ✕ 색만 다름 -->
<span class="chip green"></span>
<span class="chip red"></span>

<!-- ✓ 색 + 아이콘 + 글자 -->
<span class="chip green"><svg><!-- check --></svg> 성공</span>
<span class="chip red"><svg><!-- x --></svg> 실패</span>`,
        preview: (
            <div className="ug-co-scene">
                <div className="ug-co-cb">
                    <div className="ug-co-cbp">
                        <div className="head">색만</div>
                        <div className="ug-co-cbchip g" />
                        <div className="ug-co-cbchip r" />
                    </div>
                    <div className="ug-co-cbp">
                        <div className="head">색 + 모양</div>
                        <div className="ug-co-cbchip g">
                            <Check size={9} /> 성공
                        </div>
                        <div className="ug-co-cbchip r">
                            <X size={9} /> 실패
                        </div>
                    </div>
                </div>
                <div className="ug-co-cbnote">
                    <span className="a">색이 잘 보이는 눈</span>
                    <span className="b">색 구분이 어려운 눈</span>
                </div>
            </div>
        ),
    },

    /* ───── 배색 (추가) ───── */
    {
        id: 'color-split-complementary',
        group: '배색',
        name: '분할 보색 배색',
        en: 'Split-complementary colors',
        aka: ['스플릿 컴플리멘터리', '보색 양옆 배색', '3색 대비'],
        summary: '기준 색의 정반대 색 대신 그 양옆 두 색을 골라 함께 쓰는 방법이에요. 보색만큼 눈에 띄지만 덜 강렬하고 부드러워요.',
        when: '보색 배색은 너무 세 보일 때. 기준 색은 크게, 양옆 색 둘은 작은 강조에 곁들여요.',
        tip: '기준 색에 150도와 210도를 더하면 돼요. 셋 중 한 색을 주로 쓰고 나머지는 조금만 써요.',
        code: `:root {
  --base: hsl(220 75% 50%);
  --split-1: hsl(calc(220 + 150) 75% 45%);   /* 반대 옆 1 */
  --split-2: hsl(calc(220 + 210) 75% 45%);   /* 반대 옆 2 */
}`,
        preview: (
            <HuePicker
                offsets={[0, 150, 210]}
                labels={['기준 색', '반대 옆 1', '반대 옆 2']}
                caption="보색의 양옆 = 분할 보색"
            />
        ),
    },
    {
        id: 'color-tetradic',
        group: '배색',
        name: '사각 배색',
        en: 'Tetradic (rectangle) colors',
        aka: ['테트라딕', '4색 배색', 'Double complementary', '이중 보색'],
        summary: '색상환 위에서 사각형의 꼭짓점처럼 90도씩 떨어진 네 색을 함께 쓰는 방법이에요. 색이 풍부하지만 균형 잡기가 어려워요.',
        when: '카테고리가 네 가지인 차트, 알록달록한 일러스트, 게임·놀이 느낌의 화면.',
        tip: '네 색을 같은 비율로 쓰면 정신없어요. 한 색을 주로, 나머지 셋은 조금씩만 써요.',
        code: `:root {
  --c1: hsl(220 70% 50%);
  --c2: hsl(calc(220 + 90)  70% 45%);
  --c3: hsl(calc(220 + 180) 70% 45%);
  --c4: hsl(calc(220 + 270) 70% 45%);
}`,
        preview: (
            <HuePicker
                className="ug-co-tetra"
                offsets={[0, 90, 180, 270]}
                labels={['색 1', '색 2', '색 3', '색 4']}
                caption="사각형 꼭짓점 = 사각 배색"
            />
        ),
    },
    {
        id: 'color-warm-cool',
        group: '배색',
        name: '따뜻한 색 · 차가운 색',
        en: 'Warm & cool colors',
        aka: ['난색 · 한색', 'Color temperature', '색 온도', '진출색 · 후퇴색'],
        summary: '빨강·주황·노랑은 따뜻한 색(난색), 파랑·청록·보라는 차가운 색(한색)이에요. 따뜻한 색은 가까이 다가와 보이고 차가운 색은 멀어 보여요.',
        when: '친근하고 활기찬 느낌은 따뜻한 색, 차분하고 믿음직한 느낌은 차가운 색으로 분위기를 정할 때.',
        tip: '버튼 같은 행동 유도(CTA)에 따뜻한 색을 쓰면 눈에 잘 띄어요. 차가운 배경에 따뜻한 포인트가 대표적인 조합이에요.',
        code: `:root {
  --warm: hsl(18 80% 45%);    /* 0~60도 근처 */
  --cool: hsl(215 70% 45%);   /* 180~260도 근처 */
}
.hero { background: var(--cool); }
.cta  { background: var(--warm); }`,
        preview: (
            <div className="ug-co-scene">
                <div className="ug-co-wcbar" />
                <div className="ug-co-wcmark">
                    <span>따뜻함</span>
                    <span>차가움</span>
                </div>
                <div className="ug-co-wcrow">
                    <div className="ug-co-wccard warm" style={vars({ '--i': 0 })}>
                        <b>가까워 보여요</b>
                        활기 · 친근
                    </div>
                    <div className="ug-co-wccard cool" style={vars({ '--i': 1 })}>
                        <b>멀어 보여요</b>
                        차분 · 신뢰
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'color-saturation',
        group: '배색',
        name: '채도',
        en: 'Saturation',
        aka: ['선명도', 'Chroma', '색의 진하기', 'Vividness'],
        summary: '색이 얼마나 선명한지를 말해요. 채도가 낮으면 회색에 가까워 탁하고, 높으면 쨍하고 또렷해요.',
        when: '버튼·알림처럼 눈에 띄어야 하면 채도를 높이고, 배경·큰 면은 채도를 낮춰 차분하게 해요.',
        tip: '화면 전체를 고채도로 칠하면 눈이 피로해요. 채도를 낮추면 고급스럽고 차분한 느낌이 나요.',
        code: `.muted  { background: hsl(220 15% 50%); }   /* 채도 낮음: 탁함 */
.normal { background: hsl(220 55% 50%); }
.vivid  { background: hsl(220 95% 50%); }   /* 채도 높음: 쨍함 */`,
        preview: (
            <div className="ug-co-scene">
                <div className="ug-co-satbar">
                    {[0, 25, 50, 75, 100].map((s) => (
                        <span key={s} style={vars({ '--s': s })}>
                            {s}
                        </span>
                    ))}
                    <i className="ug-co-satknob" />
                </div>
                <div className="ug-co-satsw" />
                <div className="ug-co-cap">회색 → 쨍한 색</div>
            </div>
        ),
    },
    {
        id: 'color-pastel-vivid',
        group: '배색',
        name: '파스텔 · 비비드',
        en: 'Pastel vs Vivid tones',
        aka: ['톤', 'Tone', '연한 색 vs 쨍한 색', 'Pale / Vivid / Deep'],
        summary: '같은 색이라도 하얗게 연하면 파스텔, 맑고 쨍하면 비비드예요. 파스텔은 부드럽고 포근하고, 비비드는 강하고 활기차요.',
        when: '배경·카드·태그는 파스텔, 버튼·강조·그래프 포인트는 비비드로 나눠 쓰면 좋아요.',
        tip: '파스텔 위에 쓰는 글자는 어두운 색으로 해야 읽혀요. 비비드는 흰 글자와 어울려요.',
        code: `.pastel { background: hsl(350 80% 90%); color: #7f1d1d; }
.vivid  { background: hsl(350 85% 50%); color: #fff; }

/* 같은 색상(350), 명도·채도만 달라요 */`,
        preview: (
            <div className="ug-co-scene">
                <div className="ug-co-pv">
                    <div className="ug-co-pvcol">
                        <div className="ug-co-pvhead">파스텔</div>
                        {PV_HUES.map((h, i) => (
                            <span key={h} className="ug-co-pvchip p" style={vars({ '--h': h, '--i': i })}>
                                Aa
                            </span>
                        ))}
                    </div>
                    <div className="ug-co-pvcol">
                        <div className="ug-co-pvhead">비비드</div>
                        {PV_HUES.map((h, i) => (
                            <span key={h} className="ug-co-pvchip v" style={vars({ '--h': h, '--i': i })}>
                                Aa
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        ),
    },

    /* ───── 역할 (추가) ───── */
    {
        id: 'color-brand',
        group: '역할',
        name: '브랜드 색 팔레트',
        en: 'Brand color palette',
        aka: ['브랜드 컬러', 'Brand scale', '50~900 단계', '대표 색'],
        summary: '서비스를 대표하는 색 하나를 정하고, 같은 색의 밝고 어두운 단계들을 미리 만들어 둔 묶음이에요. 버튼·링크·배경이 모두 이 색에서 나와요.',
        when: '서비스의 첫인상을 정할 때. 브랜드 색 하나만 바꿔도 화면 전체의 분위기가 한 번에 바뀌어요.',
        tip: '밝은 단계는 배경, 중간은 버튼, 어두운 단계는 글자·눌림에 써요. 로고 색과 같은 단계를 "500"으로 삼는 경우가 많아요.',
        code: `:root { --brand-h: 220; }
.brand-100 { background: hsl(var(--brand-h) 80% 92%); }
.brand-500 { background: hsl(var(--brand-h) 75% 52%); }   /* 대표 색 */
.brand-900 { background: hsl(var(--brand-h) 70% 22%); }
.btn { background: var(--brand-500); }`,
        preview: (
            <div className="ug-co-brand">
                <div className="ug-co-blogo">
                    <i>G</i>
                    <b>Brand</b>
                </div>
                <div className="ug-co-bscale">
                    {[92, 78, 62, 48, 34, 22].map((l) => (
                        <span key={l} style={vars({ '--l': `${l}%` })} />
                    ))}
                </div>
                <div className="ug-co-brow">
                    <span className="ug-co-bbtn">시작하기</span>
                    <span className="ug-co-blink">자세히 보기</span>
                </div>
                <div className="ug-co-cap">대표 색 하나 → 모든 곳에</div>
            </div>
        ),
    },
    {
        id: 'color-surface-elevation',
        group: '역할',
        name: '다크 모드 층 밝기',
        en: 'Surface elevation (dark mode)',
        aka: ['Elevation overlay', '표면 단계', '높이에 따른 밝기', 'Surface color'],
        summary: '다크 모드에서는 그림자가 잘 안 보여서, 위에 떠 있는 면일수록 살짝 더 밝게 칠해 높이를 표현해요. 바탕이 가장 어둡고 창이 가장 밝아요.',
        when: '다크 모드의 카드·메뉴·팝업처럼 겹쳐 쌓이는 면. 어느 것이 위에 있는지 한눈에 보이게 할 때.',
        tip: '단계는 바탕 → 카드 → 메뉴 → 대화상자처럼 3~5개면 충분해요. 순수 검정(#000)보다 약간 밝은 진한 회색이 눈이 편해요.',
        code: `.dark {
  --surface-0: hsl(220 25% 10%);   /* 바탕 */
  --surface-1: hsl(220 25% 14%);   /* 카드 */
  --surface-2: hsl(220 25% 18%);   /* 메뉴 */
  --surface-3: hsl(220 25% 22%);   /* 대화상자 */
}`,
        preview: (
            <div className="ug-co-scene">
                <div className="ug-co-elev">
                    {['바탕', '카드', '메뉴', '창'].map((t, i) => (
                        <span key={t} className="ug-co-elev-box" style={vars({ '--i': i })}>
                            {t}
                        </span>
                    ))}
                </div>
                <div className="ug-co-cap">높을수록 더 밝게</div>
            </div>
        ),
    },
    {
        id: 'color-scrim-overlay',
        group: '역할',
        name: '어두운 막 (스크림)',
        en: 'Scrim / Overlay',
        aka: ['Overlay', '그라데이션 오버레이', '사진 위 어두운 막', 'Dim layer', '딤드'],
        summary: '사진 위에 반투명 검정 막을 덮어서 그 위의 글자가 또렷하게 읽히게 하는 거예요. 아래쪽만 짙게 하는 그라데이션 막이 많아요.',
        when: '사진 위에 제목을 얹는 배너·카드, 대화상자가 뜰 때 뒷배경을 어둡게 할 때.',
        tip: '막이 너무 짙으면 사진이 죽어요. 글자가 놓이는 쪽만 짙게(그라데이션) 하면 사진도 살고 글자도 읽혀요.',
        code: `.card { position: relative; background: url(/photo.jpg) center / cover; }
.card::before {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(transparent 30%, rgba(0, 0, 0, .65));
}
.card h3 { position: relative; color: #fff; }`,
        preview: (
            <div className="ug-co-scene">
                <div className="ug-co-photo">
                    <i className="sun" />
                    <i className="hill a" />
                    <i className="hill b" />
                    <i className="ug-co-scrim" />
                    <b>여행 사진 제목</b>
                    <span>막을 덮으면 글자가 읽혀요</span>
                </div>
                <div className="ug-co-cap">어두운 막(스크림)</div>
            </div>
        ),
    },

    /* ───── 표현 (추가) ───── */
    {
        id: 'color-alpha',
        group: '표현',
        name: '투명도 (알파)',
        en: 'Alpha / Opacity',
        aka: ['rgba', 'hsl() / alpha', 'Transparency', '불투명도', 'opacity vs 색 투명도'],
        summary: '색에 투명도를 더하면 뒤에 있는 것이 비쳐 보여요. 1이면 완전히 불투명, 0이면 완전히 투명하고 그 사이는 반투명이에요.',
        when: '막(오버레이), 호버 때 살짝 깔리는 배경, 겹치는 차트 영역, 그림자 색처럼 뒤가 비쳐야 하는 곳.',
        tip: '요소 전체에 opacity 를 주면 안의 글자도 같이 흐려져요. 배경만 반투명하게 하고 싶으면 색에 알파를 넣어요.',
        code: `.overlay { background: rgb(0 0 0 / 0.5); }          /* 검정 50% */
.chip    { background: hsl(220 80% 55% / 0.2); }   /* 연하게 비치는 파랑 */
.faded   { opacity: 0.5; }                         /* 글자까지 전부 흐려짐 */`,
        preview: (
            <div className="ug-co-scene">
                <div className="ug-co-alpha">
                    <i className="bar" />
                    <i className="dot" />
                </div>
                <div className="ug-co-alphakey">
                    <span style={vars({ '--a': 1 })}>1</span>
                    <span style={vars({ '--a': 0.6 })}>0.6</span>
                    <span style={vars({ '--a': 0.3 })}>0.3</span>
                </div>
                <div className="ug-co-cap">뒤가 비쳐 보여요</div>
            </div>
        ),
    },
    {
        id: 'color-oklch',
        group: '표현',
        name: '오클치 (OKLCH)',
        en: 'OKLCH color space',
        aka: ['지각 균일 색 공간', 'Perceptual color', 'oklab', 'lch'],
        summary: '사람 눈이 느끼는 밝기를 기준으로 만든 색 표기예요. 같은 밝기 숫자면 어떤 색이든 비슷한 밝기로 보여요. (HSL은 노랑이 파랑보다 훨씬 밝게 보여요.)',
        when: '색상만 바꿔도 밝기가 일정한 팔레트, 그래프 색, 접근성 대비를 지켜야 하는 테마를 만들 때.',
        tip: 'oklch(밝기 채도 색상) 순서예요. 새 브라우저에서 쓸 수 있고, 오래된 브라우저를 위해 hex 값을 먼저 적어 두면 안전해요.',
        code: `.a { background: #3b82f6;                         /* 예비 */
     background: oklch(0.65 0.18 260); }      /* 밝기 채도 색상 */

/* 색상(마지막 값)만 바꿔도 밝기가 같아서 짝 맞추기가 쉬워요 */
.b { background: oklch(0.65 0.18 150); }`,
        preview: (
            <div className="ug-co-scene">
                <div className="ug-co-ok">
                    <b>hsl · 밝기 50%</b>
                    <div className="row hsl">
                        {OK_HUES.map((h) => (
                            <i key={h} style={vars({ '--h': h })} />
                        ))}
                    </div>
                    <b>oklch · 밝기 0.7</b>
                    <div className="row ok">
                        {OK_HUES.map((h) => (
                            <i key={h} style={vars({ '--h': h })} />
                        ))}
                    </div>
                </div>
                <div className="ug-co-cap">흑백으로 보면 밝기가 달라요</div>
            </div>
        ),
    },
    {
        id: 'color-mix',
        group: '표현',
        name: '색 섞기 함수',
        en: 'color-mix()',
        aka: ['색 혼합', 'Color blending function', 'CSS 색 섞기', 'Mix colors'],
        summary: '두 색과 비율을 적으면 브라우저가 알아서 섞어 새 색을 만들어 줘요. 빨강 30% + 파랑 70%처럼 말로 하듯 써요.',
        when: '브랜드 색 하나로 호버·눌림·연한 배경을 만들 때. 테마 색이 바뀌어도 파생 색이 자동으로 따라와요.',
        tip: '"in oklch"처럼 섞는 색 공간을 고를 수 있어요. 흰색·검정과 섞으면 틴트·셰이드, 투명과 섞으면 투명도가 돼요.',
        code: `.mix    { background: color-mix(in srgb, #ef4444 40%, #3b82f6); }
.hover  { background: color-mix(in srgb, var(--accent) 85%, black); }
.softbg { background: color-mix(in srgb, var(--accent) 12%, transparent); }`,
        preview: (
            <div className="ug-co-scene">
                <div className="ug-co-mixrow">
                    <i className="a" />
                    <span>+</span>
                    <i className="b" />
                    <span>=</span>
                    <i className="r" />
                </div>
                <div className="ug-co-mixbar">
                    <i />
                </div>
                <div className="ug-co-cap">비율에 따라 색이 변해요</div>
            </div>
        ),
    },
    {
        id: 'color-scheme',
        group: '표현',
        name: '시스템 다크 모드 따르기',
        en: 'prefers-color-scheme',
        aka: ['color-scheme', '자동 다크 모드', 'System theme', 'OS 테마 따라가기'],
        summary: '사용자의 기기(운영체제) 설정이 라이트인지 다크인지 읽어서 화면 색을 자동으로 맞춰 주는 방법이에요. 설정을 바꾸면 화면도 같이 바뀌어요.',
        when: '사용자가 직접 테마를 고르기 전에 처음부터 알맞은 모드로 보여 주고 싶을 때.',
        tip: 'color-scheme: light dark 도 함께 쓰면 스크롤바·입력창 같은 기본 부품도 모드에 맞아져요. 사용자가 직접 고른 값이 있으면 그것이 우선이에요.',
        code: `:root {
  color-scheme: light dark;       /* 기본 부품도 모드를 따라가요 */
  --bg: #ffffff;  --text: #1f2937;
}
@media (prefers-color-scheme: dark) {
  :root { --bg: #0f172a; --text: #e2e8f0; }
}`,
        preview: (
            <div className="ug-co-scheme">
                <div className="ug-co-schead">
                    <span className="ug-co-scchip lt">
                        <Sun size={9} /> 라이트
                    </span>
                    <span className="ug-co-scchip dk">
                        <Moon size={9} /> 다크
                    </span>
                </div>
                <div className="ug-co-scui">
                    <b>오늘 할 일</b>
                    <div className="card">
                        <span className="ln" style={{ top: 8, width: 56 }} />
                        <span className="ln" style={{ top: 18, width: 38 }} />
                    </div>
                    <span className="go" />
                </div>
                <div className="ug-co-cap">기기 설정을 따라가요</div>
            </div>
        ),
    },
]
