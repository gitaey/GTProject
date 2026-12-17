// A안 첫 화면 그림 — 영상·지형 → 지적·필지 → 분석, 세 층을 비스듬히(아이소메트릭) 쌓는다.
// 판 안의 그림은 260×260 평면 좌표로 그리고, 판마다 같은 비틀기 행렬로 눕힌다.

const VIEW_W = 560
const VIEW_H = 600
const CX = 280 // 판 위 꼭짓점의 x
const SIZE = 260
const ISO = `matrix(0.866 0.5 -0.866 0.5 ${CX} 0)`

/** 판 위 평면 좌표 → 화면 좌표 */
const toScreen = (x: number, y: number, top: number): [number, number] => [CX + 0.866 * (x - y), top + 0.5 * (x + y)]

interface Plate {
    top: number
    face: string
    side: string
    body: string
    label: string
    /** 펼쳐지기 전 위치(겹쳐 있던 곳까지의 거리) */
    from: number
}

const terrain = `
  <path d="M0 196 C 60 176, 92 232, 150 214 S 228 186, 260 202" stroke="#85B7EB" stroke-width="9" fill="none" stroke-linecap="round"/>
  <g transform="rotate(-18 150 110)" fill="none" stroke="#4A9FD8" stroke-width="1.6">
    <ellipse cx="150" cy="110" rx="104" ry="74"/>
    <ellipse cx="150" cy="110" rx="80" ry="56"/>
    <ellipse cx="150" cy="110" rx="56" ry="38"/>
    <ellipse cx="150" cy="110" rx="32" ry="21" fill="#A9CDEA"/>
  </g>`

const STRIPS_UP = [0, 30, 52, 80, 104, 140, 170, 196, 230, 260]
const STRIPS_DOWN = [0, 40, 64, 96, 120, 150, 186, 214, 260]
const parcels = `
  <rect x="80" y="0" width="24" height="118" fill="#A9CDEA"/>
  <rect x="104" y="0" width="36" height="118" fill="#4A9FD8"/>
  <rect x="120" y="132" width="30" height="128" fill="#1F5A8C"/>
  <rect x="0" y="118" width="${SIZE}" height="14" fill="#EEF2F6"/>
  <g stroke="#1F5A8C" stroke-width="1.3" stroke-opacity="0.55">
    ${STRIPS_UP.slice(1, -1).map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="118"/>`).join('')}
    ${STRIPS_DOWN.slice(1, -1).map((x) => `<line x1="${x}" y1="132" x2="${x}" y2="260"/>`).join('')}
    <line x1="0" y1="118" x2="${SIZE}" y2="118"/><line x1="0" y1="132" x2="${SIZE}" y2="132"/>
    <line x1="0" y1="64" x2="80" y2="64"/><line x1="140" y1="52" x2="260" y2="52"/><line x1="150" y1="200" x2="260" y2="200"/>
  </g>`

const POINTS: [number, number][] = [[50, 60], [200, 80], [90, 190], [180, 205], [140, 130]]
const data = `
  <g stroke="#4A9FD8" stroke-width="1.6" stroke-dasharray="5 5">
    <line x1="50" y1="60" x2="140" y2="130"/><line x1="140" y1="130" x2="200" y2="80"/>
    <line x1="140" y1="130" x2="90" y2="190"/><line x1="140" y1="130" x2="180" y2="205"/>
  </g>
  ${POINTS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#2A6FA8"/>`).join('')}`

const PLATES: Plate[] = [
    { top: 310, face: '#E3EEF8', side: '#A9CDEA', body: terrain, label: '영상·지형', from: -150 },
    { top: 165, face: '#FFFFFF', side: '#D3DBE4', body: parcels, label: '지적·필지 DB', from: 0 },
    { top: 20, face: '#F4F8FC', side: '#C3D7EA', body: data, label: '분석·시각화', from: 150 },
]

/** 맨 위 판에서 위로 솟는 막대(행렬 밖에서 그려 똑바로 선다) */
const BARS: { at: [number, number]; h: number; fill: string }[] = [
    { at: [200, 80], h: 58, fill: '#4A9FD8' },
    { at: [140, 130], h: 92, fill: '#1F5A8C' },
    { at: [90, 190], h: 44, fill: '#2A6FA8' },
]

function plate(p: Plate, i: number): string {
    const id = `plate-${i}`
    return `
  <g class="iso-layer" style="--from:${p.from}px;--delay:${0.15 + i * 0.08}s">
    <g transform="translate(0 ${p.top + 10})"><rect width="${SIZE}" height="${SIZE}" rx="10" fill="${p.side}" transform="${ISO}"/></g>
    <g transform="translate(0 ${p.top})">
      <g transform="${ISO}">
        <clipPath id="${id}"><rect width="${SIZE}" height="${SIZE}" rx="10"/></clipPath>
        <rect width="${SIZE}" height="${SIZE}" rx="10" fill="${p.face}" stroke="#1F5A8C" stroke-opacity="0.18"/>
        <g clip-path="url(#${id})">${p.body}</g>
      </g>
    </g>
  </g>`
}

export function heroArt(): string {
    const topPlate = PLATES[2].top
    const bars = BARS.map((b) => {
        const [x, y] = toScreen(b.at[0], b.at[1], topPlate)
        return `<rect x="${x - 7}" y="${y - b.h}" width="14" height="${b.h}" rx="2" fill="${b.fill}"/><rect x="${x}" y="${y - b.h}" width="7" height="${b.h}" rx="2" fill="#163f66" opacity="0.25"/>`
    }).join('')
    const labels = PLATES.map(
        (p) => `<li style="top:${(((p.top + 130) / VIEW_H) * 100).toFixed(1)}%">${p.label}</li>`,
    ).join('')
    return `
<figure class="a-hero__pic a-iso" aria-label="영상·지형 위에 지적·필지 DB를 쌓고, 그 위에서 분석하는 GIS의 세 층">
  <svg viewBox="0 0 ${VIEW_W} ${VIEW_H}" role="img" aria-hidden="true">
    ${PLATES.map(plate).join('')}
    <g class="iso-bars">${bars}</g>
  </svg>
  <ul class="a-iso__labels">${labels}</ul>
</figure>`
}
