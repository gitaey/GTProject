import Map from 'ol/Map'
import View from 'ol/View'
import { fromLonLat } from 'ol/proj'
import { createBaseLayer } from '../basemap'

/** 첫 화면 위성지도 판이 비추는 곳 — 광주 도심(상무지구~충장로) */
const CITY: [number, number] = [126.868, 35.153]

/** 판 위에 솟는 빛 기둥 — 판 안 위치(%)와 높이(px). 장식이라 실제 자료가 아니다 */
const COLUMNS: [number, number, number][] = [
    [50, 50, 210], // 가운데 — 맥박 고리가 함께 뜬다
    [31, 38, 120],
    [64, 32, 150],
    [70, 61, 95],
    [40, 68, 135],
    [22, 58, 70],
    [58, 78, 80],
    [78, 44, 60],
]

/** 3차원 판 HTML — 지도는 mountTwin이 채운다 */
export function twinMarkup(): string {
    return `<div class="b-stage" aria-hidden="true">
  <div class="b-plate" data-plate>
    <div class="b-plate__map" data-twin-map></div>
    <div class="b-plate__tint"></div>
    <div class="b-plate__grid"></div>
    ${COLUMNS.map(
        ([x, y, h], i) =>
            `<span class="b-col${i === 0 ? ' b-col--main' : ''}" style="left:${x}%;top:${y}%;--h:${h}px;--d:${(i * 0.25).toFixed(2)}s"><i></i><i></i></span>`,
    ).join('')}
    <span class="b-ring" style="left:50%;top:50%"></span>
  </div>
</div>`
}

/**
 * 위성지도를 판에 그리고, 처음 한 번 "내려다보던 지도가 비스듬히 일어서는" 장면을 튼다.
 * 마우스를 움직이면 판이 살짝 따라 기운다(움직임 줄이기 설정이면 둘 다 하지 않는다).
 */
export function mountTwin(root: HTMLElement, key: string | undefined): void {
    const mapEl = root.querySelector<HTMLElement>('[data-twin-map]')
    const plate = root.querySelector<HTMLElement>('[data-plate]')
    if (!mapEl || !plate) return

    const map = new Map({
        target: mapEl,
        layers: [createBaseLayer('Satellite', key, (broken) => mapEl.classList.toggle('is-broken', broken))],
        view: new View({ center: fromLonLat(CITY), zoom: 14.2 }),
        controls: [],
        interactions: [],
    })

    // 타일이 다 온 뒤에 판을 보여 주고 일어서게 한다 — 빈 격자만 보이는 몇 초를 없앤다(느리면 3.5초에 그냥 시작)
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let ready = false
    let shown = false
    const show = (): void => {
        if (shown) return
        shown = true
        plate.classList.add('is-ready')
        if (still) {
            plate.classList.add('is-up')
            return
        }
        requestAnimationFrame(() => requestAnimationFrame(() => plate.classList.add('is-up')))
        // 마우스를 따라 살짝 기울기 — 일어서는 장면이 끝난 뒤부터
        window.setTimeout(() => {
            ready = true
            plate.classList.add('is-live')
        }, 2400)
    }
    map.once('rendercomplete', show)
    window.setTimeout(show, 3500)
    if (still) return

    let raf = 0
    root.addEventListener('pointermove', (e) => {
        if (!ready || e.pointerType !== 'mouse') return
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(() => {
            const r = root.getBoundingClientRect()
            const nx = (e.clientX - r.left) / r.width - 0.5
            const ny = (e.clientY - r.top) / r.height - 0.5
            plate.style.setProperty('--mx', `${(nx * 6).toFixed(2)}deg`)
            plate.style.setProperty('--my', `${(-ny * 4).toFixed(2)}deg`)
        })
    })
}
