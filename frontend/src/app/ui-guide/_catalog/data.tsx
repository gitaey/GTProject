import type { CSSProperties, ReactNode } from 'react'
import { ArrowDown, ArrowUp, Check, ChevronRight, Minus } from 'lucide-react'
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

/* ── 새로 추가한 미리보기 조각 ── */

/** 파이 조각 (길이는 전체 100 중 몇 칸, 사이 틈 1칸) */
const PIE_SLICES: { len: number; off: number; o: number }[] = [
    { len: 39, off: 0, o: 1 },
    { len: 27, off: -40, o: 0.7 },
    { len: 19, off: -68, o: 0.45 },
    { len: 11, off: -88, o: 0.25 },
]

/** 레이더 차트 — 가운데 (85,63) 에서 5방향 */
const radarPt = (k: number, r: number): string => {
    const a = ((-90 + k * 72) * Math.PI) / 180
    return `${(85 + r * Math.cos(a)).toFixed(1)},${(63 + r * Math.sin(a)).toFixed(1)}`
}
const radarPoly = (rs: number[]): string => rs.map((r, k) => radarPt(k, r)).join(' ')
const RADAR_DATA = [34, 24, 38, 20, 30]

/** 깔때기 단계 — 위쪽 폭 */
const FUNNEL_W = [124, 98, 72, 48, 34]
const funnelPts = (i: number): string => {
    const y = 16 + i * 24
    const a = FUNNEL_W[i] / 2
    const b = FUNNEL_W[i + 1] / 2
    return `${85 - a},${y} ${85 + a},${y} ${85 + b},${y + 21} ${85 - b},${y + 21}`
}

const HIST_H = [10, 22, 40, 60, 72, 56, 34, 18, 8]

const LT_A = [30, 46, 38, 62, 50]
const LT_B = [22, 30, 44, 40, 58]

const RS_ROWS: { name: string; v: string }[] = [
    { name: '가온', v: '320' },
    { name: '나래', v: '1,280' },
    { name: '다솜', v: '540' },
    { name: '라온', v: '910' },
]

const TD_ROWS: { label: string; value: string; kind: 'up' | 'down' | 'flat'; pct: string }[] = [
    { label: '방문자', value: '12,840', kind: 'up', pct: '12.4%' },
    { label: '주문', value: '340', kind: 'down', pct: '5.1%' },
    { label: '신규 가입', value: '58', kind: 'flat', pct: '0%' },
]

/** 지도 모양을 단순하게 흉내 낸 여섯 구역 (c = 구역 가운데) */
const MAP_REGIONS: { pts: string; c: [number, number] }[] = [
    { pts: '22,22 62,14 58,50 16,56', c: [40, 36] },
    { pts: '62,14 104,20 100,54 58,50', c: [81, 35] },
    { pts: '104,20 148,16 142,50 100,54', c: [123, 35] },
    { pts: '16,56 58,50 66,92 26,96', c: [41, 73] },
    { pts: '58,50 100,54 108,98 66,92', c: [83, 74] },
    { pts: '100,54 142,50 150,90 108,98', c: [125, 73] },
]

interface MapBaseProps {
    /** 있으면 구역마다 진하기(0~1)를 준다 — 단계구분도 */
    levels?: number[]
}

function MapBase({ levels }: MapBaseProps) {
    return (
        <>
            {MAP_REGIONS.map((r, i) => (
                <polygon
                    key={i}
                    className={levels ? 'ug-d-reg-ch' : 'ug-d-reg'}
                    points={r.pts}
                    style={levels ? ({ '--o': levels[i], '--i': i } as CSSProperties) : undefined}
                />
            ))}
        </>
    )
}

const MAP_DOTS: [number, number][] = [
    [30, 32],
    [44, 26],
    [48, 42],
    [36, 46],
    [70, 26],
    [84, 34],
    [92, 22],
    [76, 44],
    [112, 30],
    [128, 26],
    [134, 40],
    [120, 44],
    [32, 72],
    [46, 84],
    [74, 70],
    [88, 80],
    [96, 64],
    [80, 88],
    [116, 66],
    [130, 78],
    [138, 62],
]

const CLUSTERS: { c: [number, number]; r: number; n: number; dots: [number, number][] }[] = [
    {
        c: [40, 38],
        r: 12,
        n: 6,
        dots: [
            [32, 32],
            [46, 30],
            [50, 44],
            [34, 46],
            [42, 38],
            [28, 42],
        ],
    },
    {
        c: [118, 36],
        r: 10,
        n: 4,
        dots: [
            [110, 30],
            [124, 28],
            [130, 40],
            [116, 44],
        ],
    },
    {
        c: [84, 78],
        r: 11,
        n: 5,
        dots: [
            [76, 72],
            [90, 74],
            [84, 86],
            [94, 82],
            [78, 84],
        ],
    },
]

const SYMBOL_R = [8, 14, 10, 6, 16, 11]

const FLOWS: { d: string; w: number; head: [number, number, number] }[] = [
    { d: 'M40 36 Q70 32 80 68', w: 3, head: [80, 68, 74.5] },
    { d: 'M123 35 Q122 62 90 70', w: 2.2, head: [90, 70, 166] },
    { d: 'M88 82 Q108 106 124 80', w: 1.6, head: [124, 80, -58] },
]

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
        name: '도넛 차트',
        en: 'Donut chart',
        aka: ['도넛 그래프', 'Ring chart', '가운데가 빈 파이 차트'],
        summary: '파이 차트의 가운데를 비운 모양이에요. 전체 중 몫을 고리로 보여 주고, 빈 가운데에 총합 같은 숫자를 써 넣어요.',
        when: '전체 100% 중 비율을 보여 주면서 핵심 숫자 하나를 같이 보여 주고 싶을 때. 대시보드 카드에 잘 어울려요.',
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
    {
        id: 'data-pie',
        group: '차트',
        name: '파이 차트',
        en: 'Pie chart',
        aka: ['원 그래프', '원형 차트', 'Pie graph'],
        summary: '동그란 케이크를 자르듯 전체를 조각으로 나눠서, 각 조각이 전체의 얼마인지 보여 줘요.',
        when: '"전체 중 몇 %인가"를 보여 줄 때. 조각이 2~5개일 때 가장 읽기 좋아요.',
        tip: '조각이 6개를 넘거나 크기가 비슷하면 구분이 어려워요. 그럴 땐 막대 차트가 더 정확해요.',
        code: `.pie {
  width: 120px; height: 120px; border-radius: 50%;
  background: conic-gradient(
    #4f6ef7 0 40%,
    #8ea2fa 40% 68%,
    #bcc8fc 68% 88%,
    #dde3fe 88% 100%
  );
}`,
        preview: (
            <div className="ug-screen">
                <Chart>
                    <g transform="rotate(-90 62 63)">
                        {PIE_SLICES.map((s, i) => (
                            <circle
                                key={i}
                                className="ug-d-pie"
                                cx={62}
                                cy={63}
                                r={25}
                                pathLength={100}
                                style={{ '--len': s.len, '--off': s.off, '--o': s.o, '--i': i } as CSSProperties}
                            />
                        ))}
                    </g>
                    {PIE_SLICES.map((s, i) => (
                        <g key={i}>
                            <rect x={108} y={34 + i * 17} width={8} height={8} rx={2} fill="var(--ug-accent)" opacity={s.o} />
                            <rect className="ug-d-tick" x={120} y={36 + i * 17} width={28} height={4} rx={2} />
                        </g>
                    ))}
                </Chart>
            </div>
        ),
    },
    {
        id: 'data-radar',
        group: '차트',
        name: '레이더 차트',
        en: 'Radar chart',
        aka: ['방사형 차트', '거미줄 차트', 'Spider chart', 'Web chart'],
        summary: '여러 항목의 점수를 별 모양 거미줄 위에 찍고 이어서, 어디가 강하고 어디가 약한지 한눈에 보여 줘요.',
        when: '게임 캐릭터 능력치, 팀 역량 평가처럼 한 대상을 여러 기준으로 비교할 때.',
        tip: '항목은 5~8개가 좋아요. 항목 순서에 따라 모양이 달라지니 관련 있는 것끼리 이웃하게 놓아요.',
        code: `<svg viewBox="0 0 170 126">
  <polygon points="85,23 123,51 108,95 62,95 47,51" fill="none" stroke="#ccc" />
  <polygon points="85,29 108,56 99,86 70,82 54,53"
           fill="rgba(79,110,247,.25)" stroke="#4f6ef7" stroke-width="2" />
</svg>`,
        preview: (
            <div className="ug-screen">
                <Chart>
                    {[40, 27, 14].map((r) => (
                        <polygon key={r} className="ug-d-radar-grid" points={radarPoly([r, r, r, r, r])} />
                    ))}
                    {[0, 1, 2, 3, 4].map((k) => {
                        const [x, y] = radarPt(k, 40).split(',')
                        return <line key={k} className="ug-d-radar-grid" x1={85} y1={63} x2={x} y2={y} />
                    })}
                    {[0, 1, 2, 3, 4].map((k) => {
                        const [x, y] = radarPt(k, 49).split(',')
                        return (
                            <rect key={k} className="ug-d-tick" x={Number(x) - 6} y={Number(y) - 1.5} width={12} height={3} rx={1.5} />
                        )
                    })}
                    <g className="ug-d-radar-data">
                        <polygon className="ug-d-radar-fill" points={radarPoly(RADAR_DATA)} />
                        {RADAR_DATA.map((r, k) => {
                            const [x, y] = radarPt(k, r).split(',')
                            return <circle key={k} className="ug-d-radar-dot" cx={x} cy={y} r={2.2} />
                        })}
                    </g>
                </Chart>
            </div>
        ),
    },
    {
        id: 'data-funnel',
        group: '차트',
        name: '깔때기 차트',
        en: 'Funnel chart',
        aka: ['퍼널', '전환 깔때기', 'Conversion funnel'],
        summary: '단계가 내려갈수록 사람이 줄어드는 모습을 위가 넓고 아래가 좁은 깔때기로 보여 줘요.',
        when: '방문 → 가입 → 장바구니 → 결제처럼 단계마다 몇 명이 남는지 볼 때.',
        tip: '단계 사이에 "몇 %가 남았는지"를 함께 적으면, 어디서 가장 많이 떠나는지 바로 보여요.',
        code: `.stage { margin: 0 auto; height: 28px; background: #4f6ef7; }
.stage:nth-child(1) { width: 100%; }
.stage:nth-child(2) { width: 72%; opacity: .75; }
.stage:nth-child(3) { width: 45%; opacity: .5; }
/* clip-path 로 사다리꼴을 만들면 더 깔때기답다 */`,
        preview: (
            <div className="ug-screen">
                <Chart>
                    {[0, 1, 2, 3].map((i) => (
                        <g key={i} className="ug-d-fn" style={idx(i)}>
                            <polygon points={funnelPts(i)} fill="var(--ug-accent)" opacity={1 - i * 0.22} />
                            <rect x={75} y={16 + i * 24 + 9} width={20} height={3} rx={1.5} fill="var(--ug-screen)" opacity={0.85} />
                        </g>
                    ))}
                </Chart>
            </div>
        ),
    },
    {
        id: 'data-histogram',
        group: '차트',
        name: '히스토그램',
        en: 'Histogram',
        aka: ['도수 분포도', '분포 그래프', 'Distribution chart'],
        summary: '값을 구간으로 나눠 각 구간에 몇 개가 들어가는지 막대로 보여 줘요. 막대끼리 붙어 있는 게 막대 차트와 달라요.',
        when: '시험 점수, 나이, 응답 시간처럼 "값이 어디에 몰려 있는지" 볼 때.',
        tip: '구간 폭에 따라 모양이 크게 달라져요. 너무 좁으면 들쭉날쭉, 너무 넓으면 뭉개져요.',
        code: `.hist { display: flex; align-items: flex-end; gap: 0; height: 120px; }
.hist i { flex: 1; background: #4f6ef7; border: 1px solid #fff; }
/* 막대 사이를 띄우지 않는 것이 막대 차트와의 차이 */`,
        preview: (
            <div className="ug-screen">
                <Chart>
                    <line className="ug-d-grid" x1={14} y1={44} x2={158} y2={44} />
                    <line className="ug-d-axis" x1={12} y1={104} x2={158} y2={104} />
                    {HIST_H.map((h, i) => (
                        <rect
                            key={i}
                            className={`ug-d-bar ug-d-hbar${i === 4 ? ' hi' : ''}`}
                            style={idx(i)}
                            x={17 + i * 15}
                            y={104 - h}
                            width={15}
                            height={h}
                        />
                    ))}
                    {[0, 2, 4, 6, 8].map((i) => (
                        <rect key={i} className="ug-d-tick" x={19 + i * 15} y={110} width={11} height={3} rx={1.5} />
                    ))}
                </Chart>
            </div>
        ),
    },
    {
        id: 'data-legend-toggle',
        group: '차트',
        name: '범례 눌러 끄기',
        en: 'Legend toggle',
        aka: ['시리즈 숨기기', 'Interactive legend', '범례 필터'],
        summary: '차트 위 범례(색 설명표)를 누르면 그 줄의 데이터가 사라졌다 나타나요. 보고 싶은 것만 골라 볼 수 있어요.',
        when: '한 차트에 계열이 여러 개라 겹쳐 보일 때. 하나씩 끄고 켜며 비교해요.',
        tip: '꺼진 범례는 흐리게 남겨 두어야 다시 켤 수 있다는 걸 알아요. 키보드로도 누를 수 있게 button 으로 만들어요.',
        code: `legend.addEventListener('click', (e) => {
  const key = e.target.closest('[data-series]')?.dataset.series
  if (!key) return
  hidden.has(key) ? hidden.delete(key) : hidden.add(key)
  chart.querySelectorAll(\`[data-series="\${key}"]\`)
    .forEach((el) => el.classList.toggle('off', hidden.has(key)))
})`,
        preview: (
            <div className="ug-screen">
                <Chart>
                    <g>
                        <rect x={20} y={11} width={8} height={8} rx={2} fill="var(--ug-accent)" />
                        <rect className="ug-d-tick" x={31} y={13} width={22} height={4} rx={2} />
                    </g>
                    <g className="ug-d-lt-b">
                        <rect x={62} y={11} width={8} height={8} rx={2} fill="var(--ug-accent)" fillOpacity={0.35} />
                        <rect className="ug-d-tick" x={73} y={13} width={22} height={4} rx={2} />
                    </g>
                    <line className="ug-d-axis" x1={12} y1={104} x2={158} y2={104} />
                    {LT_A.map((h, i) => (
                        <rect key={i} x={BAR_X(i)} y={104 - h} width={11} height={h} rx={2} fill="var(--ug-accent)" />
                    ))}
                    {LT_B.map((h, i) => (
                        <rect
                            key={i}
                            className="ug-d-lt-b"
                            x={BAR_X(i) + 12}
                            y={104 - h}
                            width={11}
                            height={h}
                            rx={2}
                            fill="var(--ug-accent)"
                            fillOpacity={0.35}
                        />
                    ))}
                </Chart>
                <span className="ug-cursor ug-d-lt-cursor" />
            </div>
        ),
    },

    /* ───── 표 ───── */
    {
        id: 'data-row-selection',
        group: '표',
        name: '줄 선택 (일괄 처리)',
        en: 'Row selection',
        aka: ['체크박스 선택', 'Bulk actions', '다중 선택', '일괄 작업'],
        summary: '표 줄마다 체크박스를 두어 여러 줄을 고르고, 고른 것들에 한꺼번에 삭제 같은 일을 해요.',
        when: '메일 지우기, 상품 여러 개 숨기기처럼 같은 일을 여러 줄에 반복해야 할 때.',
        tip: '맨 위 체크박스는 "전체 선택"이에요. 일부만 골랐을 땐 가로줄(−) 모양으로 보여 줘요. 고른 개수를 꼭 알려 줘요.',
        code: `const [picked, setPicked] = useState<Set<number>>(new Set())

const toggle = (id: number) =>
  setPicked((prev) => {
    const next = new Set(prev)
    next.has(id) ? next.delete(id) : next.add(id)
    return next
  })

{picked.size > 0 && <Bar>{picked.size}개 선택 · <button>삭제</button></Bar>}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-d-rs">
                    <div className="ug-d-rs-head">
                        <span className="ug-d-rs-box head">
                            <Minus size={7} strokeWidth={4} />
                        </span>
                        <span className="ug-line strong" style={{ width: 34 }} />
                        <span className="ug-line strong" style={{ width: 24, marginLeft: 'auto' }} />
                    </div>
                    {RS_ROWS.map((r, i) => (
                        <div key={r.name} className={`ug-d-rs-row${i === 0 ? ' s1' : i === 2 ? ' s2' : ''}`}>
                            <span className="ug-d-rs-box">
                                <Check size={7} strokeWidth={4} />
                            </span>
                            <span className="ug-d-rs-name">{r.name}</span>
                            <span className="ug-d-rs-val">{r.v}</span>
                        </div>
                    ))}
                    <div className="ug-d-rs-bar">
                        <span className="ug-d-rs-n1">1개 선택</span>
                        <span className="ug-d-rs-n2">2개 선택</span>
                        <span className="ug-d-rs-del">삭제</span>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'data-inline-edit',
        group: '표',
        name: '칸 바로 고치기',
        en: 'Inline editing',
        aka: ['인라인 편집', 'Editable cell', 'In-place edit', '셀 편집'],
        summary: '표의 칸을 눌러서 그 자리에서 바로 값을 고치고 저장해요. 편집 화면으로 따로 넘어가지 않아도 돼요.',
        when: '가격, 수량, 이름처럼 짧은 값을 자주 고치는 목록. 한 칸 고치려고 창을 여는 번거로움을 없애요.',
        tip: 'Enter 로 저장, Esc 로 취소할 수 있게 해요. 저장되면 체크 표시나 색 깜빡임으로 알려 줘요.',
        code: `{editing ? (
  <input
    autoFocus
    defaultValue={value}
    onKeyDown={(e) => {
      if (e.key === 'Enter') save(e.currentTarget.value)
      if (e.key === 'Escape') setEditing(false)
    }}
    onBlur={(e) => save(e.currentTarget.value)}
  />
) : (
  <span onDoubleClick={() => setEditing(true)}>{value}</span>
)}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-d-ie">
                    <div className="ug-d-ie-row head">
                        <span className="ug-line strong" style={{ width: 30 }} />
                        <span className="ug-line strong" style={{ width: 24, marginLeft: 'auto' }} />
                    </div>
                    {[
                        { name: '연필', v: '1,200' },
                        { name: '공책', v: '', edit: true },
                        { name: '지우개', v: '800' },
                    ].map((r) => (
                        <div key={r.name} className="ug-d-ie-row">
                            <span className="ug-d-ie-name">{r.name}</span>
                            {r.edit ? (
                                <span className="ug-d-ie-cell">
                                    <span className="ug-d-ie-old">2,000</span>
                                    <span className="ug-d-ie-new">
                                        2,500
                                        <i className="ug-d-ie-caret" />
                                    </span>
                                    <Check className="ug-d-ie-ok" size={8} strokeWidth={4} />
                                </span>
                            ) : (
                                <span className="ug-d-ie-val">{r.v}</span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        ),
    },

    /* ───── 숫자 요약 ───── */
    {
        id: 'data-progress-ring',
        group: '숫자 요약',
        name: '진행 링',
        en: 'Progress ring',
        aka: ['원형 진행률', 'Circular progress', 'Radial progress', '도넛 진행'],
        summary: '동그란 띠가 목표를 향해 얼마나 찼는지 보여 주고, 가운데에 퍼센트 숫자를 크게 적어요.',
        when: '목표 달성률, 용량 사용량, 업로드 진행처럼 "얼마나 왔나"를 작은 자리에 보여 줄 때.',
        tip: '띠 끝을 둥글게(round) 하면 부드러워요. 색만으로 뜻을 전하지 말고 숫자도 함께 적어요.',
        code: `<svg viewBox="0 0 80 80">
  <circle cx="40" cy="40" r="34" fill="none" stroke="#e5e7eb" stroke-width="9" />
  <circle cx="40" cy="40" r="34" fill="none" stroke="#4f6ef7" stroke-width="9"
          stroke-linecap="round" pathLength="100" stroke-dasharray="72 100"
          transform="rotate(-90 40 40)" />
</svg>`,
        preview: (
            <div className="ug-screen">
                <Chart>
                    <g transform="rotate(-90 85 63)">
                        <circle className="ug-d-pr-track" cx={85} cy={63} r={36} />
                        <circle className="ug-d-pr-val" cx={85} cy={63} r={36} pathLength={100} />
                    </g>
                </Chart>
                <div className="ug-d-pr-num">
                    <b />
                    <span>달성</span>
                </div>
            </div>
        ),
    },
    {
        id: 'data-trend-delta',
        group: '숫자 요약',
        name: '증감 표시',
        en: 'Trend delta',
        aka: ['▲▼ 표시', 'Delta indicator', 'Change badge', '변화율'],
        summary: '숫자 옆에 지난번보다 늘었는지(▲), 줄었는지(▼), 그대로인지(−)를 색과 화살표로 알려 줘요.',
        when: '표나 목록의 숫자에 "좋아졌나 나빠졌나"를 바로 읽게 하고 싶을 때.',
        tip: '색만 쓰면 색을 구분 못 하는 사람이 놓쳐요. 화살표와 숫자를 같이 써요. 이탈률처럼 줄어야 좋은 값은 색을 거꾸로 써요.',
        code: `<span class="delta up">▲ 12.4%</span>
<span class="delta down">▼ 5.1%</span>
<span class="delta flat">− 0%</span>

.delta.up   { color: #15803d; background: #dcfce7; }
.delta.down { color: #b91c1c; background: #fee2e2; }
.delta.flat { color: #6b7280; background: #f3f4f6; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-d-td">
                    <span className="ug-title">이번 주</span>
                    {TD_ROWS.map((r, i) => (
                        <div key={r.label} className="ug-d-td-row">
                            <span className="ug-d-td-label">{r.label}</span>
                            <b className="ug-d-td-val">{r.value}</b>
                            <span className={`ug-d-td-pill ${r.kind}`} style={idx(i)}>
                                {r.kind === 'up' && <ArrowUp size={8} strokeWidth={3} />}
                                {r.kind === 'down' && <ArrowDown size={8} strokeWidth={3} />}
                                {r.kind === 'flat' && <Minus size={8} strokeWidth={3} />}
                                {r.pct}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        ),
    },

    /* ───── 지도 · 공간 ───── */
    {
        id: 'data-choropleth',
        group: '지도 · 공간',
        name: '단계구분도',
        en: 'Choropleth map',
        aka: ['색칠 지도', '구역별 색 지도', 'Thematic map', '통계 지도'],
        summary: '시·군·구 같은 구역을 값의 크기에 따라 진하거나 연한 색으로 칠한 지도예요. 진할수록 값이 커요.',
        when: '지역별 인구, 범죄율, 평균 소득처럼 "구역마다 하나의 값"이 있을 때.',
        tip: '구역 넓이가 큰 곳이 눈에 먼저 띄어요. 사람 수 자체보다 "1000명당" 같은 비율로 칠하면 공평해요. 범례(색 설명)는 꼭 달아요.',
        code: `// OpenLayers — 값에 따라 구역 색을 고르는 스타일 함수
const color = (v: number) =>
  v > 80 ? 'rgba(79,110,247,1)' : v > 50 ? 'rgba(79,110,247,.7)'
  : v > 20 ? 'rgba(79,110,247,.4)' : 'rgba(79,110,247,.15)'

layer.setStyle((f) => new Style({
  fill: new Fill({ color: color(f.get('value')) }),
  stroke: new Stroke({ color: '#fff', width: 1 }),
}))`,
        preview: (
            <div className="ug-screen">
                <Chart>
                    <MapBase levels={[0.2, 0.5, 0.85, 0.35, 1, 0.6]} />
                    {[0.2, 0.45, 0.7, 1].map((o, i) => (
                        <rect key={i} x={104 + i * 12} y={108} width={11} height={6} rx={1.5} fill="var(--ug-accent)" opacity={o} />
                    ))}
                    <rect className="ug-d-tick" x={20} y={110} width={30} height={3} rx={1.5} />
                </Chart>
            </div>
        ),
    },
    {
        id: 'data-dot-map',
        group: '지도 · 공간',
        name: '점 지도',
        en: 'Dot map',
        aka: ['점 분포도', 'Point map', '마커 지도', 'Dot density map'],
        summary: '사건·가게·센서가 있는 자리마다 작은 점을 하나씩 찍은 지도예요. 점이 몰린 곳이 한눈에 보여요.',
        when: '편의점 위치, 사고 발생 지점처럼 "어디에 있는가"가 중요한 자료.',
        tip: '점이 너무 많으면 겹쳐서 덩어리로만 보여요. 그땐 점을 반투명하게 하거나 묶음(클러스터)·열지도로 바꿔요.',
        code: `// OpenLayers — 점 하나를 지도에 찍기
const dot = new Feature(new Point(fromLonLat([126.98, 37.57])))
dot.setStyle(new Style({
  image: new CircleStyle({
    radius: 4,
    fill: new Fill({ color: 'rgba(79,110,247,.8)' }),
  }),
}))
source.addFeature(dot)`,
        preview: (
            <div className="ug-screen">
                <Chart>
                    <MapBase />
                    {MAP_DOTS.map(([x, y], i) => (
                        <circle key={i} className="ug-d-mdot" cx={x} cy={y} r={3} style={idx(i % 7)} />
                    ))}
                </Chart>
            </div>
        ),
    },
    {
        id: 'data-cluster-marker',
        group: '지도 · 공간',
        name: '마커 묶음 (클러스터)',
        en: 'Marker cluster',
        aka: ['클러스터링', 'Clustered markers', '숫자 마커', 'Point clustering'],
        summary: '가까이 있는 점들을 하나의 동그라미로 묶고 몇 개인지 숫자를 적어요. 지도를 확대하면 다시 낱개로 풀려요.',
        when: '점이 수천 개라 그냥 찍으면 지도가 가려지고 느려질 때.',
        tip: '묶는 거리(distance)를 너무 크게 하면 숫자만 보여요. 숫자 원을 눌렀을 때 그 자리로 확대되게 해 줘요.',
        code: `// OpenLayers — Cluster 소스로 가까운 점을 묶는다
import Cluster from 'ol/source/Cluster'

const clusters = new Cluster({ source: pointSource, distance: 40 })
layer.setSource(clusters)
// 스타일에서 feature.get('features').length 가 묶인 개수`,
        preview: (
            <div className="ug-screen">
                <Chart>
                    <MapBase />
                    {CLUSTERS.map((cl, i) => (
                        <g key={i}>
                            <g className="ug-d-cl-dots">
                                {cl.dots.map(([x, y], k) => (
                                    <circle key={k} cx={x} cy={y} r={3} className="ug-d-cl-dot" />
                                ))}
                            </g>
                            <g className="ug-d-cl-big">
                                <circle cx={cl.c[0]} cy={cl.c[1]} r={cl.r + 4} fill="var(--ug-accent)" opacity={0.25} />
                                <circle cx={cl.c[0]} cy={cl.c[1]} r={cl.r} fill="var(--ug-accent)" />
                                <text className="ug-d-cl-text" x={cl.c[0]} y={cl.c[1] + 3.5}>
                                    {cl.n}
                                </text>
                            </g>
                        </g>
                    ))}
                </Chart>
            </div>
        ),
    },
    {
        id: 'data-proportional-symbol',
        group: '지도 · 공간',
        name: '크기 원 지도',
        en: 'Proportional symbol map',
        aka: ['비례 기호 지도', '버블 지도', 'Bubble map', 'Graduated symbols'],
        summary: '위치마다 원을 놓고, 값이 클수록 원을 크게 그린 지도예요. 구역을 칠하지 않고 원 크기로 비교해요.',
        when: '도시별 인구, 지점별 매출처럼 "어디에 얼마나 많은가"를 보여 줄 때.',
        tip: '원 넓이(반지름이 아니라)가 값에 비례하게 만들어야 해요. 원이 겹치면 반투명으로 하고 작은 원을 위에 놓아요.',
        code: `// 반지름 = 제곱근 → 넓이가 값에 비례
const radius = (v: number) => Math.sqrt(v / max) * 24

feature.setStyle(new Style({
  image: new CircleStyle({
    radius: radius(feature.get('value')),
    fill: new Fill({ color: 'rgba(79,110,247,.35)' }),
    stroke: new Stroke({ color: '#4f6ef7', width: 1.5 }),
  }),
}))`,
        preview: (
            <div className="ug-screen">
                <Chart>
                    <MapBase />
                    {MAP_REGIONS.map((r, i) => (
                        <circle key={i} className="ug-d-ps" cx={r.c[0]} cy={r.c[1]} r={SYMBOL_R[i]} style={idx(i)} />
                    ))}
                    <circle className="ug-d-ps-key" cx={118} cy={110} r={2.5} />
                    <circle className="ug-d-ps-key" cx={128} cy={109} r={4} />
                    <circle className="ug-d-ps-key" cx={142} cy={107} r={6} />
                </Chart>
            </div>
        ),
    },
    {
        id: 'data-flow-map',
        group: '지도 · 공간',
        name: '이동 화살표 지도',
        en: 'Flow map',
        aka: ['흐름 지도', '출발-도착 지도', 'OD 지도', 'Origin-destination map'],
        summary: '출발한 곳에서 도착한 곳까지 화살표 선을 그어, 사람이나 물건이 어디서 어디로 움직이는지 보여 줘요.',
        when: '출퇴근 이동, 택배 물동량, 철새 이동 경로처럼 "이동"이 이야기의 중심일 때.',
        tip: '선 굵기를 이동량에 비례하게 하면 큰 흐름이 보여요. 선이 많으면 엉키니 큰 것만 남기거나 곡선으로 그려요.',
        code: `// OpenLayers — 출발·도착을 잇는 선 + 화살촉
const line = new Feature(new LineString([from, to]))
line.setStyle(new Style({
  stroke: new Stroke({ color: '#4f6ef7', width: volume / 100 }),
}))
// 화살촉은 선의 마지막 점에 회전한 삼각형 아이콘을 얹는다`,
        preview: (
            <div className="ug-screen">
                <Chart>
                    <MapBase />
                    {FLOWS.map((f, i) => (
                        <g key={i}>
                            <path className="ug-d-flow" d={f.d} strokeWidth={f.w} />
                            <polygon
                                className="ug-d-flow-head"
                                points="-6,-3.5 0,0 -6,3.5"
                                transform={`translate(${f.head[0]} ${f.head[1]}) rotate(${f.head[2]})`}
                            />
                        </g>
                    ))}
                    <circle className="ug-d-flow-from" cx={40} cy={36} r={3.5} />
                    <circle className="ug-d-flow-from" cx={123} cy={35} r={3.5} />
                    <circle className="ug-d-flow-from" cx={88} cy={82} r={3.5} />
                </Chart>
            </div>
        ),
    },
]
