import type { CSSProperties, ReactNode } from 'react'
import { ArrowDown, ArrowUp, ChevronRight } from 'lucide-react'
import type { GuideEntry } from '../types'

/* ── 미리보기 조각 ── */

/** 애니메이션 순서 번호(--i) — CSS 에서 지연 시간 계산에 쓴다 */
const idx = (i: number): CSSProperties => ({ '--i': i }) as CSSProperties

interface ChartProps {
    children: ReactNode
}

/** 작은 화면 안쪽(170×126)에 꽉 차는 SVG */
function Chart({ children }: ChartProps) {
    return (
        <svg className="ug-d-svg" viewBox="0 0 170 126" aria-hidden="true">
            {children}
        </svg>
    )
}

const BAR_H = [40, 64, 50, 84, 70]
const BAR_X = (i: number) => 18 + i * 28

/** 막대 아래 이름 자리 (회색 점선 대신 작은 막대) */
function Ticks() {
    return (
        <>
            {BAR_H.map((_, i) => (
                <rect key={i} className="ug-d-tick" x={BAR_X(i) + 4} y={110} width={12} height={3} rx={1.5} />
            ))}
        </>
    )
}

/** 줄·점 그래프가 같이 쓰는 점 좌표 */
const LINE_PTS: [number, number][] = [
    [18, 84],
    [48, 62],
    [78, 72],
    [108, 40],
    [138, 50],
    [156, 26],
]

const SCATTER_PTS: [number, number][] = [
    [24, 92],
    [34, 80],
    [40, 90],
    [52, 70],
    [60, 78],
    [72, 58],
    [80, 66],
    [92, 48],
    [104, 56],
    [116, 38],
    [128, 46],
    [142, 30],
]

const DONUT: { len: number; start: number; cls: string }[] = [
    { len: 45, start: 0, cls: 'a' },
    { len: 30, start: 45, cls: 'b' },
    { len: 25, start: 75, cls: 'c' },
]

/** 잔디 그래프 칸의 진하기 (0~4) — 일부러 들쭉날쭉하게 */
const HEAT_LEVELS = Array.from({ length: 98 }, (_, i) => (i * 7 + (i >> 2) * 3 + (i % 3)) % 5)

const SORT_ROWS = [
    { name: '가온', v: 35, from: 0, to: 3 },
    { name: '나래', v: 82, from: 1, to: 0 },
    { name: '다솜', v: 47, from: 2, to: 2 },
    { name: '라온', v: 64, from: 3, to: 1 },
]

const FZ_HEAD = ['1월', '2월', '3월', '4월', '5월', '6월']
const FZ_ROWS: { name: string; v: number[] }[] = [
    { name: '서울', v: [12, 18, 22, 25, 30, 34] },
    { name: '부산', v: [9, 11, 15, 19, 21, 24] },
    { name: '대구', v: [7, 10, 13, 14, 18, 20] },
    { name: '광주', v: [5, 8, 9, 12, 15, 16] },
]

const SPARKS: { label: string; value: string; d: string; end: [number, number]; cls: string }[] = [
    { label: '방문', value: '12.8k', d: 'M0 16 L10 12 L20 14 L30 8 L40 9 L50 4 L60 2', end: [60, 2], cls: '' },
    { label: '주문', value: '340', d: 'M0 6 L10 9 L20 7 L30 12 L40 10 L50 15 L60 14', end: [60, 14], cls: 'down' },
    { label: '문의', value: '58', d: 'M0 12 L10 6 L20 13 L30 8 L40 14 L50 7 L60 10', end: [60, 10], cls: '' },
]

const TT_H = [36, 56, 44, 70, 60]

/* ── 용어 목록 ── */

export const DATA_ENTRIES: GuideEntry[] = [
    /* ───── 차트 ───── */
    {
        id: 'data-bar-chart',
        group: '차트',
        name: '막대 차트',
        en: 'Bar chart',
        aka: ['세로 막대', 'Column chart', '가로 막대 (Horizontal bar)', '막대그래프'],
        summary: '값이 클수록 막대가 길어지는 그래프예요. 막대 길이만 비교하면 누가 더 큰지 바로 알 수 있어요.',
        when: '월별 매출, 지역별 인원처럼 "항목끼리 크기를 비교"할 때. 가장 먼저 떠올리는 기본 차트예요.',
        tip: '막대는 0에서 시작해야 해요. 중간부터 자르면 차이가 실제보다 크게 보여요. 이름이 길면 가로 막대가 읽기 좋아요.',
        code: `<!-- 가장 단순한 막대 차트 (CSS 만) -->
<div class="bars">
  <i style="height:40%"></i>
  <i style="height:64%"></i>
  <i style="height:84%"></i>
</div>

.bars { display: flex; align-items: flex-end; gap: 8px; height: 120px; }
.bars i { flex: 1; background: #4f6ef7; border-radius: 4px 4px 0 0; }
.bars i { transform-origin: bottom; animation: grow .6s ease-out both; }
@keyframes grow { from { transform: scaleY(0); } }`,
        preview: (
            <div className="ug-screen">
                <Chart>
                    <rect className="ug-d-tick strong" x={18} y={12} width={46} height={4} rx={2} />
                    <line className="ug-d-grid" x1={14} y1={44} x2={158} y2={44} />
                    <line className="ug-d-grid" x1={14} y1={74} x2={158} y2={74} />
                    <line className="ug-d-axis" x1={12} y1={104} x2={158} y2={104} />
                    {BAR_H.map((h, i) => (
                        <rect
                            key={i}
                            className={`ug-d-bar${i === 3 ? ' hi' : ''}`}
                            style={idx(i)}
                            x={BAR_X(i)}
                            y={104 - h}
                            width={20}
                            height={h}
                            rx={3}
                        />
                    ))}
                    <Ticks />
                </Chart>
            </div>
        ),
    },
    {
        id: 'data-stacked-bar',
        group: '차트',
        name: '누적 막대 차트',
        en: 'Stacked bar chart',
        aka: ['쌓은 막대', 'Stacked column', '100% 누적 막대'],
        summary: '막대 하나 안에 여러 조각을 위로 쌓아서, 전체 크기와 구성 비율을 한꺼번에 보여 줘요.',
        when: '월별 매출을 상품별로 나눠 보거나, 전체와 그 안의 몫을 같이 보여 주고 싶을 때.',
        tip: '맨 아래 조각만 기준선이 같아서 비교하기 쉬워요. 위쪽 조각끼리는 비교가 어려우니 조각은 2~4개로 줄여요.',
        code: `<div class="stack">
  <i class="a" style="height:30px"></i>
  <i class="b" style="height:20px"></i>
</div>

.stack { display: flex; flex-direction: column-reverse; width: 24px; }
.a { background: #4f6ef7; }
.b { background: rgba(79,110,247,.35); }`,
        preview: (
            <div className="ug-screen">
                <Chart>
                    <rect x={20} y={11} width={7} height={7} rx={2} fill="var(--ug-accent)" />
                    <rect x={30} y={13} width={22} height={3} rx={1.5} className="ug-d-tick" />
                    <rect x={62} y={11} width={7} height={7} rx={2} fill="var(--ug-accent)" opacity={0.35} />
                    <rect x={72} y={13} width={22} height={3} rx={1.5} className="ug-d-tick" />
                    <line className="ug-d-axis" x1={12} y1={104} x2={158} y2={104} />
                    {[
                        [30, 20],
                        [40, 26],
                        [34, 38],
                        [50, 24],
                    ].map(([a, b], i) => (
                        <g key={i} className="ug-d-stk" style={idx(i)}>
                            <rect x={22 + i * 34} y={104 - a} width={24} height={a} fill="var(--ug-accent)" />
                            <rect
                                x={22 + i * 34}
                                y={104 - a - b}
                                width={24}
                                height={b}
                                rx={3}
                                fill="var(--ug-accent)"
                                opacity={0.35}
                            />
                        </g>
                    ))}
                </Chart>
            </div>
        ),
    },
    {
        id: 'data-line-chart',
        group: '차트',
        name: '선 차트',
        en: 'Line chart',
        aka: ['꺾은선 그래프', 'Line graph', '추이 그래프', 'Trend line'],
        summary: '점들을 선으로 이어서 시간이 지나며 값이 오르내리는 흐름을 보여 줘요.',
        when: '일별 방문자, 주가, 기온처럼 "시간에 따라 어떻게 변하는지" 볼 때.',
        tip: '선은 5개 이하로 해요. 많으면 실타래처럼 엉켜요. 점을 찍어 두면 실제 값이 있는 자리를 알 수 있어요.',
        code: `<svg viewBox="0 0 170 126">
  <path d="M18 84 L48 62 L78 72 L108 40 L138 50 L156 26"
        pathLength="1" class="line" />
</svg>

.line { fill: none; stroke: #4f6ef7; stroke-width: 2;
        stroke-dasharray: 1; animation: draw 1.2s ease-out both; }
@keyframes draw { from { stroke-dashoffset: 1; } }`,
        preview: (
            <div className="ug-screen">
                <Chart>
                    <line className="ug-d-grid" x1={14} y1={36} x2={158} y2={36} />
                    <line className="ug-d-grid" x1={14} y1={68} x2={158} y2={68} />
                    <line className="ug-d-axis" x1={12} y1={104} x2={158} y2={104} />
                    <path
                        className="ug-d-lineplot"
                        pathLength={1}
                        d="M18 84 L48 62 L78 72 L108 40 L138 50 L156 26"
                    />
                    {LINE_PTS.map(([x, y], i) => (
                        <circle key={i} className="ug-d-dot" style={idx(i)} cx={x} cy={y} r={3} />
                    ))}
                </Chart>
            </div>
        ),
    },
    {
        id: 'data-area-chart',
        group: '차트',
        name: '영역 차트',
        en: 'Area chart',
        aka: ['면적 그래프', 'Filled line chart'],
        summary: '선 차트 아래쪽을 색으로 칠한 그래프예요. 선이 흐름을, 색칠한 면이 "양(크기)"을 느끼게 해 줘요.',
        when: '누적 방문자, 서버 사용량처럼 "얼마나 쌓였는지, 얼마나 차지하는지"를 강조하고 싶을 때.',
        tip: '색은 연하게 칠해요. 여러 개를 겹치면 뒤쪽이 가려지니 반투명으로 해요.',
        code: `<svg viewBox="0 0 170 126">
  <path d="M16 88 C36 88 40 50 64 54 S96 84 116 60 S140 26 156 30 L156 104 L16 104 Z"
        fill="rgba(79,110,247,.22)" />
  <path d="M16 88 C36 88 40 50 64 54 S96 84 116 60 S140 26 156 30"
        fill="none" stroke="#4f6ef7" stroke-width="2" />
</svg>`,
        preview: (
            <div className="ug-screen">
                <Chart>
                    <line className="ug-d-grid" x1={14} y1={36} x2={158} y2={36} />
                    <line className="ug-d-grid" x1={14} y1={68} x2={158} y2={68} />
                    <line className="ug-d-axis" x1={12} y1={104} x2={158} y2={104} />
                </Chart>
                <div className="ug-d-wipe">
                    <svg className="ug-d-svg" viewBox="0 0 170 126" aria-hidden="true">
                        <path
                            className="ug-d-areafill"
                            d="M16 88 C36 88 40 50 64 54 S96 84 116 60 S140 26 156 30 L156 104 L16 104 Z"
                        />
                        <path
                            className="ug-d-arealine"
                            d="M16 88 C36 88 40 50 64 54 S96 84 116 60 S140 26 156 30"
                        />
                    </svg>
                </div>
            </div>
        ),
    },
    {
        id: 'data-donut-chart',
        group: '차트',
        name: '파이 · 도넛 차트',
        en: 'Pie / Donut chart',
        aka: ['원 그래프', '원형 차트', 'Circle graph', '도넛 (가운데가 빈 파이)'],
        summary: '동그란 케이크를 자르듯 전체를 조각으로 나눠서 "어느 몫이 얼마인지" 보여 줘요. 가운데가 비면 도넛이에요.',
        when: '전체 100% 중 비율을 보여 줄 때. 도넛은 가운데 빈 곳에 총합이나 핵심 숫자를 써 넣기 좋아요.',
        tip: '조각이 5개를 넘으면 구분이 어려워요. 그럴 땐 막대 차트가 더 잘 읽혀요.',
        code: `<svg viewBox="0 0 100 100">
  <!-- pathLength=100 이면 dasharray 숫자가 곧 % -->
  <circle cx="50" cy="50" r="30" pathLength="100" fill="none"
          stroke="#4f6ef7" stroke-width="14"
          stroke-dasharray="45 100" transform="rotate(-90 50 50)" />
  <circle cx="50" cy="50" r="30" pathLength="100" fill="none"
          stroke="#f8cf5a" stroke-width="14"
          stroke-dasharray="30 100" stroke-dashoffset="-45"
          transform="rotate(-90 50 50)" />
</svg>`,
        preview: (
            <div className="ug-screen">
                <Chart>
                    <circle className="ug-d-donut-bg" cx={62} cy={63} r={28} />
                    {DONUT.map((s, i) => (
                        <circle
                            key={s.cls}
                            className={`ug-d-seg ${s.cls}`}
                            style={{ '--len': s.len, '--start': s.start, '--i': i } as CSSProperties}
                            cx={62}
                            cy={63}
                            r={28}
                            pathLength={100}
                        />
                    ))}
                    <text className="ug-d-svgtext" x={62} y={67}>
                        100
                    </text>
                    {DONUT.map((s, i) => (
                        <g key={s.cls}>
                            <rect className={`ug-d-legend ${s.cls}`} x={110} y={46 + i * 16} width={8} height={8} rx={2} />
                            <rect className="ug-d-tick" x={122} y={48 + i * 16} width={26} height={4} rx={2} />
                        </g>
                    ))}
                </Chart>
            </div>
        ),
    },
    {
        id: 'data-scatter',
        group: '차트',
        name: '산점도',
        en: 'Scatter plot',
        aka: ['점 그래프', 'Scatter chart', 'XY 플롯', '버블 차트 (점 크기도 값)'],
        summary: '점 하나가 데이터 하나예요. 점이 모인 모양을 보고 두 값이 서로 관계가 있는지 알 수 있어요.',
        when: '키와 몸무게, 광고비와 매출처럼 "한쪽이 커지면 다른 쪽도 커질까?"를 알아볼 때.',
        tip: '점이 아주 많으면 겹쳐서 안 보여요. 점을 반투명하게 하거나 작게 해요. 추세선을 하나 그어 주면 이해가 쉬워요.',
        code: `<svg viewBox="0 0 170 126">
  <circle cx="52" cy="70" r="3" class="dot" />
  <circle cx="92" cy="48" r="3" class="dot" />
  <!-- 추세선 -->
  <line x1="20" y1="92" x2="146" y2="30" stroke-dasharray="3 3" />
</svg>

.dot { fill: #4f6ef7; opacity: .8; }`,
        preview: (
            <div className="ug-screen">
                <Chart>
                    <line className="ug-d-axis" x1={14} y1={16} x2={14} y2={104} />
                    <line className="ug-d-axis" x1={14} y1={104} x2={158} y2={104} />
                    <line className="ug-d-trend" x1={20} y1={92} x2={146} y2={30} />
                    {SCATTER_PTS.map(([x, y], i) => (
                        <circle key={i} className="ug-d-sc" style={idx(i)} cx={x} cy={y} r={3.4} />
                    ))}
                </Chart>
            </div>
        ),
    },
    {
        id: 'data-heatmap',
        group: '차트',
        name: '히트맵 (잔디 그래프)',
        en: 'Heatmap',
        aka: ['잔디 그래프', 'Contribution graph', '열 지도', '활동 달력'],
        summary: '칸마다 값의 크기를 "색의 진하기"로 나타낸 그래프예요. 진할수록 많다는 뜻이고, 깃허브의 초록 잔디가 대표 예시예요.',
        when: '요일·시간대별 접속량, 매일의 활동량처럼 칸이 많은 데이터를 한눈에 훑어볼 때.',
        tip: '색은 한 가지 색의 진하기로만 바꿔요. 여러 색을 섞으면 어느 쪽이 더 큰지 헷갈려요. 옆에 "적음 ~ 많음" 안내를 꼭 붙여요.',
        code: `<div class="heat">
  <i class="l0"></i><i class="l3"></i><i class="l1"></i><i class="l4"></i>
</div>

.heat { display: grid; grid-auto-flow: column; grid-template-rows: repeat(7, 9px); gap: 2px; }
.heat i { width: 9px; border-radius: 2px; background: #e5e7eb; }
.l1 { background: color-mix(in srgb, #4f6ef7 25%, #fff); }
.l3 { background: color-mix(in srgb, #4f6ef7 75%, #fff); }
.l4 { background: #4f6ef7; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-d-hm">
                    <span className="ug-title">활동</span>
                    <div className="ug-d-hm-grid">
                        {HEAT_LEVELS.map((l, i) => (
                            <i key={i} className={`ug-d-hm-cell l${l}`} style={idx(i)} />
                        ))}
                    </div>
                    <div className="ug-d-hm-legend">
                        <span>적음</span>
                        {[0, 1, 2, 3, 4].map((l) => (
                            <i key={l} className={`ug-d-hm-sw l${l}`} />
                        ))}
                        <span>많음</span>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'data-gauge',
        group: '차트',
        name: '게이지 차트',
        en: 'Gauge chart',
        aka: ['계기판', 'Speedometer', 'Dial', '반원 게이지'],
        summary: '자동차 속도계처럼 반원 위에 바늘로 "지금 값이 어디쯤인지" 보여 줘요.',
        when: 'CPU 사용률, 목표 달성도처럼 하나의 값이 최소~최대 중 어디인지 한눈에 알려 줄 때.',
        tip: '값 하나만 보여 줄 수 있어서 공간 대비 정보가 적어요. 정확한 숫자도 같이 써 줘요.',
        code: `<svg viewBox="0 0 170 126">
  <path d="M35 90 A50 50 0 0 1 135 90" pathLength="100"
        fill="none" stroke="#e5e7eb" stroke-width="10" />
  <path d="M35 90 A50 50 0 0 1 135 90" pathLength="100"
        fill="none" stroke="#4f6ef7" stroke-width="10"
        stroke-dasharray="70 100" />
  <!-- 바늘: 값에 맞춰 -90deg(왼쪽) ~ 90deg(오른쪽) 회전 -->
  <line x1="85" y1="90" x2="85" y2="52" style="transform-origin:85px 90px; transform:rotate(36deg)" />
</svg>`,
        preview: (
            <div className="ug-screen">
                <Chart>
                    <path className="ug-d-gauge-track" pathLength={100} d="M35 90 A50 50 0 0 1 135 90" />
                    <path className="ug-d-gauge-val" pathLength={100} d="M35 90 A50 50 0 0 1 135 90" />
                    <text className="ug-d-svgtext soft" x={35} y={106}>
                        0
                    </text>
                    <text className="ug-d-svgtext soft" x={135} y={106}>
                        100
                    </text>
                    <g className="ug-d-needle">
                        <line x1={85} y1={90} x2={85} y2={50} />
                    </g>
                    <circle className="ug-d-hub" cx={85} cy={90} r={5} />
                    <text className="ug-d-svgtext" x={85} y={116}>
                        70%
                    </text>
                </Chart>
            </div>
        ),
    },

    /* ───── 표 ───── */
    {
        id: 'data-sortable-table',
        group: '표',
        name: '정렬되는 표',
        en: 'Sortable table',
        aka: ['Sortable header', '열 정렬', 'Sort by column', '오름차순 · 내림차순'],
        summary: '표 머리글을 누르면 그 열을 기준으로 줄 순서가 바뀌어요. 화살표로 지금 어떤 방향인지 알려 줘요.',
        when: '점수순, 이름순, 날짜순처럼 사용자가 보고 싶은 기준으로 목록을 다시 줄 세우게 할 때.',
        tip: '화살표 방향(↑ 오름차순, ↓ 내림차순)을 꼭 보여 줘요. 같은 머리글을 또 누르면 방향이 뒤집히게 하는 게 보통이에요.',
        code: `<th aria-sort="descending">
  <button>점수 ↓</button>
</th>

// 클릭하면 정렬
const sorted = [...rows].sort((a, b) =>
  dir === 'asc' ? a.score - b.score : b.score - a.score)`,
        preview: (
            <div className="ug-screen">
                <div className="ug-d-st">
                    <div className="ug-d-st-head">
                        <span>이름</span>
                        <span className="ug-d-st-sort">
                            점수
                            <ArrowDown size={8} strokeWidth={3} />
                        </span>
                    </div>
                    <div className="ug-d-st-body">
                        {SORT_ROWS.map((r) => (
                            <div
                                key={r.name}
                                className="ug-d-st-row"
                                style={{ '--from': r.from, '--to': r.to } as CSSProperties}
                            >
                                <span className="ug-d-st-name">{r.name}</span>
                                <span className="ug-d-st-bar">
                                    <i style={{ width: `${r.v}%` }} />
                                </span>
                                <b>{r.v}</b>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'data-frozen-column',
        group: '표',
        name: '고정 열 · 고정 머리줄',
        en: 'Frozen column / Sticky header',
        aka: ['Freeze panes', '열 고정', 'Pinned column', 'Sticky column'],
        summary: '표를 옆이나 아래로 밀어도 첫 열(이름)이나 맨 윗줄은 제자리에 붙어 있어요. 엑셀의 "틀 고정"과 같아요.',
        when: '열이 아주 많은 표에서, 스크롤해도 "이 숫자가 누구 것인지" 계속 볼 수 있어야 할 때.',
        tip: '고정된 열 옆에 그림자를 살짝 주면 "아래로 다른 열이 지나간다"는 게 보여요. 고정 열은 너무 넓으면 안 돼요.',
        code: `th:first-child, td:first-child {
  position: sticky;
  left: 0;              /* 왼쪽에 붙기 */
  background: #fff;     /* 뒤로 지나가는 칸이 비치지 않게 */
  z-index: 1;
}
thead th {
  position: sticky;
  top: 0;               /* 위쪽에 붙기 */
}
.table-wrap { overflow: auto; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-d-fz">
                    <div className="ug-d-fz-row head">
                        <b className="ug-d-fz-name">이름</b>
                        <span className="ug-d-fz-view">
                            <span className="ug-d-fz-cells">
                                {FZ_HEAD.map((h) => (
                                    <span key={h}>{h}</span>
                                ))}
                            </span>
                        </span>
                    </div>
                    {FZ_ROWS.map((r) => (
                        <div key={r.name} className="ug-d-fz-row">
                            <b className="ug-d-fz-name">{r.name}</b>
                            <span className="ug-d-fz-view">
                                <span className="ug-d-fz-cells">
                                    {r.v.map((n, i) => (
                                        <span key={i}>{n}</span>
                                    ))}
                                </span>
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
    {
        id: 'data-expandable-row',
        group: '표',
        name: '펼침 행',
        en: 'Expandable row',
        aka: ['Accordion row', 'Row details', '행 펼치기', 'Master-detail'],
        summary: '줄을 누르면 그 줄 아래로 자세한 내용이 펼쳐져요. 화살표(▸)가 돌아가면서 열렸다는 걸 알려 줘요.',
        when: '표는 요약만 보여 주고, 궁금한 줄만 자세히 보게 하고 싶을 때. 주문 내역, 로그 같은 곳에서 많이 써요.',
        tip: '화살표를 줄 맨 앞에 두면 "펼쳐지는 줄"이라는 게 바로 보여요. 키보드(Enter)로도 열리게 해 줘요.',
        code: `<tr onclick="toggle(this)" aria-expanded="false">
  <td>▸ 주문 #102</td><td>12,000원</td>
</tr>
<tr class="detail" hidden>
  <td colspan="2">상품: 의자 2개 · 배송: 준비 중</td>
</tr>

.detail { max-height: 0; overflow: hidden; transition: max-height .25s; }
.open + .detail { max-height: 40px; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-d-ex">
                    <div className="ug-d-ex-head">
                        <ChevronRight className="ug-d-ex-chev idle" size={9} strokeWidth={3} />
                        <span>주문 #101</span>
                        <b>8,000</b>
                    </div>
                    <div className="ug-d-ex-head hot">
                        <ChevronRight className="ug-d-ex-chev" size={9} strokeWidth={3} />
                        <span>주문 #102</span>
                        <b>12,000</b>
                    </div>
                    <div className="ug-d-ex-body">
                        <div>
                            <span>상품</span>
                            <b>의자 2개</b>
                        </div>
                        <div>
                            <span>배송</span>
                            <b>준비 중</b>
                        </div>
                    </div>
                    <div className="ug-d-ex-head">
                        <ChevronRight className="ug-d-ex-chev idle" size={9} strokeWidth={3} />
                        <span>주문 #103</span>
                        <b>5,500</b>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'data-virtual-list',
        group: '표',
        name: '가상 스크롤',
        en: 'Virtual scroll',
        aka: ['Virtualized list', 'Windowing', '무한 스크롤 목록 (비슷하지만 다름)', 'react-window'],
        summary: '1만 줄이 있어도 지금 화면에 보이는 몇 줄만 실제로 그리고, 스크롤하면 그 몇 줄의 내용만 바꿔 끼워요.',
        when: '줄이 수천~수만 개인 표나 목록이 느려질 때. 화면에 그리는 개수를 일정하게 유지해서 빠르게 해 줘요.',
        tip: '줄 높이가 같으면 계산이 쉬워요. 대신 브라우저 기본 검색(Ctrl+F)으로 화면 밖 줄은 못 찾아요.',
        code: `const ROW = 22
const start = Math.floor(scrollTop / ROW)
const visible = rows.slice(start, start + 4 + 2)   // 위아래 여유 2줄

<div style={{ height: rows.length * ROW }}>        {/* 전체 길이만 흉내 */}
  <div style={{ transform: \`translateY(\${start * ROW}px)\` }}>
    {visible.map(renderRow)}
  </div>
</div>`,
        preview: (
            <div className="ug-screen">
                <div className="ug-d-vl-strip" />
                <div className="ug-d-vl-win" />
                <div className="ug-d-vl-view">
                    <div className="ug-d-vl-track">
                        {Array.from({ length: 10 }, (_, i) => (
                            <div key={i} className="ug-d-vl-row">
                                <b>#{i + 1}</b>
                                <span className="ug-line" />
                            </div>
                        ))}
                    </div>
                </div>
                <span className="ug-d-vl-cap">보이는 4줄만 그려요</span>
            </div>
        ),
    },

    /* ───── 숫자 요약 ───── */
    {
        id: 'data-kpi-card',
        group: '숫자 요약',
        name: 'KPI 카드',
        en: 'KPI card',
        aka: ['Stat card', '지표 카드', 'Metric tile', '증감 배지 (Delta badge)'],
        summary: '가장 중요한 숫자 하나를 크게 보여 주고, 옆에 지난번보다 늘었는지(▲) 줄었는지(▼)를 작게 붙인 카드예요.',
        when: '대시보드 맨 위에서 "오늘 방문자 1,280명 (▲12%)"처럼 핵심 숫자를 바로 읽게 할 때.',
        tip: '▲가 항상 좋은 건 아니에요. 이탈률은 내려가야 좋아요. 색은 "좋음 = 초록, 나쁨 = 빨강"으로 뜻에 맞춰요.',
        code: `<div class="kpi">
  <span class="label">방문자</span>
  <strong class="num">1,280</strong>
  <span class="delta up">▲ 12%</span>
</div>

.num { font-size: 24px; font-weight: 800; font-variant-numeric: tabular-nums; }
.delta.up   { color: #16a34a; }
.delta.down { color: #dc2626; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-d-kpi">
                    <div className="ug-d-kpi-card">
                        <span className="ug-d-kpi-label">방문자</span>
                        <b className="ug-d-kpi-num a" />
                        <span className="ug-d-kpi-delta">
                            <ArrowUp size={8} strokeWidth={3} />
                            12%
                        </span>
                        <span className="ug-d-kpi-sub">지난달보다</span>
                    </div>
                    <div className="ug-d-kpi-card">
                        <span className="ug-d-kpi-label">이탈률</span>
                        <b className="ug-d-kpi-num b" />
                        <span className="ug-d-kpi-delta">
                            <ArrowDown size={8} strokeWidth={3} />4%
                        </span>
                        <span className="ug-d-kpi-sub">지난달보다</span>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'data-sparkline',
        group: '숫자 요약',
        name: '스파크라인',
        en: 'Sparkline',
        aka: ['미니 차트', 'Mini chart', 'Inline chart', '작은 선 그래프'],
        summary: '글자 크기만 한 아주 작은 선 그래프예요. 축도 눈금도 없이 "요즘 오르는 중인지 내리는 중인지"만 보여 줘요.',
        when: '표나 목록의 한 줄 옆에 숫자와 함께 흐름을 붙이고 싶을 때. 공간이 좁아도 쓸 수 있어요.',
        tip: '정확한 값을 읽는 용도가 아니에요. 마지막 점을 찍어 주면 "지금" 위치가 보여요.',
        code: `<svg viewBox="0 0 60 20" width="60" height="20">
  <path d="M0 16 L10 12 L20 14 L30 8 L40 9 L50 4 L60 2"
        fill="none" stroke="#4f6ef7" stroke-width="1.5" />
  <circle cx="60" cy="2" r="2" fill="#4f6ef7" />
</svg>`,
        preview: (
            <div className="ug-screen">
                <div className="ug-d-sp">
                    <span className="ug-title">오늘의 지표</span>
                    {SPARKS.map((s, i) => (
                        <div key={s.label} className="ug-d-sp-row">
                            <span className="ug-d-sp-label">{s.label}</span>
                            <svg className={`ug-d-sp-svg ${s.cls}`} viewBox="-2 -2 66 24" aria-hidden="true">
                                <path className="ug-d-sp-line" style={idx(i)} pathLength={1} d={s.d} />
                                <circle className="ug-d-sp-end" style={idx(i)} cx={s.end[0]} cy={s.end[1]} r={2.4} />
                            </svg>
                            <b>{s.value}</b>
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
    {
        id: 'data-tooltip',
        group: '숫자 요약',
        name: '데이터 툴팁',
        en: 'Data tooltip',
        aka: ['Hover tooltip', '호버 값 표시', 'Chart tooltip', 'Data label (항상 보이는 값)'],
        summary: '차트의 막대나 점에 마우스를 올리면 그 자리에서 정확한 숫자가 말풍선으로 떠요. 평소엔 깔끔하게 두고, 궁금할 때만 보여 줘요.',
        when: '차트에 숫자를 전부 적으면 지저분할 때. 올린 막대는 진하게 해서 어느 값인지 같이 알려 줘요.',
        tip: '말풍선이 차트 밖으로 잘리지 않게 위치를 조절해요. 터치 화면에는 호버가 없으니 "눌렀을 때" 보이게도 만들어 줘요.',
        code: `bar.addEventListener('mouseenter', () => {
  tip.textContent = \`\${bar.dataset.label} · \${bar.dataset.value}\`
  tip.style.left = bar.offsetLeft + bar.offsetWidth / 2 + 'px'
  tip.hidden = false
})
bar.addEventListener('mouseleave', () => (tip.hidden = true))

.tip { position: absolute; transform: translateX(-50%);
       background: #1f2937; color: #fff; padding: 3px 6px; border-radius: 4px; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-d-tt">
                    {TT_H.map((h, i) => (
                        <span
                            key={i}
                            className={`ug-d-tt-bar${i === 1 ? ' hot-a' : ''}${i === 3 ? ' hot-b' : ''}`}
                            style={{ left: BAR_X(i) - 4, height: h }}
                        />
                    ))}
                    <span className="ug-d-tt-base" />
                    <span className="ug-d-tt-tip a">2월 · 56</span>
                    <span className="ug-d-tt-tip b">4월 · 70</span>
                    <span className="ug-cursor ug-d-tt-cursor" />
                </div>
            </div>
        ),
    },
]
