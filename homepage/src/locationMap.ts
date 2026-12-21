import Feature from 'ol/Feature'
import Map from 'ol/Map'
import Overlay from 'ol/Overlay'
import View from 'ol/View'
import { defaults as defaultControls } from 'ol/control/defaults'
import { mouseOnly, platformModifierKeyOnly } from 'ol/events/condition'
import Point from 'ol/geom/Point'
import DragPan from 'ol/interaction/DragPan'
import { defaults as defaultInteractions } from 'ol/interaction/defaults'
import MouseWheelZoom from 'ol/interaction/MouseWheelZoom'
import VectorLayer from 'ol/layer/Vector'
import { fromLonLat } from 'ol/proj'
import VectorSource from 'ol/source/Vector'
import { Fill, RegularShape, Stroke, Style } from 'ol/style'
import { createBaseLayer } from './basemap'

/**
 * 찾아오는 길 지도 — 확대·축소 단추, Ctrl(맥은 ⌘)+휠로 확대·축소, 휴대폰은 두 손가락으로 움직임.
 * 페이지를 내리다 지도에 걸려 지도만 움직이는 일을 막는다(그냥 휠·한 손가락은 페이지가 내려가고 안내만 잠깐 뜬다).
 */
export function mountLocationMap(el: HTMLElement, key: string | undefined, at: [number, number], color: string, label?: string): void {
    const marker = new Feature(new Point(fromLonLat(at)))
    const pin = new Style({
        image: new RegularShape({
            points: 40, // 꼭짓점이 많으면 원
            radius: 10,
            fill: new Fill({ color }),
            stroke: new Stroke({ color: '#ffffff', width: 2.5 }),
        }),
    })
    marker.setStyle(pin)

    // 마우스는 그냥 끌기, 손가락은 두 개일 때만 — 한 손가락으로 쓸면 페이지가 내려간다(OL이 터치 기본 동작을 막지 않음)
    const dragPan: DragPan = new DragPan({ condition: (e) => mouseOnly(e) || dragPan.getPointerCount() === 2 })
    const map = new Map({
        target: el,
        layers: [
            createBaseLayer('Base', key, (broken) => el.classList.toggle('is-broken', broken)),
            new VectorLayer({ className: 'loc-pin', source: new VectorSource({ features: [marker] }) }),
        ],
        view: new View({ center: fromLonLat(at), zoom: 17, minZoom: 7, maxZoom: 19 }),
        controls: defaultControls({
            rotate: false,
            zoomOptions: { zoomInTipLabel: '지도 확대', zoomOutTipLabel: '지도 축소' },
            attributionOptions: { collapsible: false, tipLabel: '지도 출처' },
        }),
        interactions: defaultInteractions({ altShiftDragRotate: false, pinchRotate: false, dragPan: false, mouseWheelZoom: false }).extend([
            dragPan,
            new MouseWheelZoom({ condition: platformModifierKeyOnly }),
        ]),
    })

    // 그냥 휠·한 손가락이면 페이지는 그대로 내려가고, 지도를 움직이는 방법만 잠깐 알려 준다
    const hint = document.createElement('div')
    hint.className = 'loc-hint'
    hint.setAttribute('aria-hidden', 'true')
    el.appendChild(hint)
    const mac = /Mac|iPhone|iPad/.test(navigator.platform)
    let timer = 0
    const flash = (text: string): void => {
        hint.textContent = text
        hint.classList.add('is-on')
        window.clearTimeout(timer)
        timer = window.setTimeout(() => hint.classList.remove('is-on'), 1400)
    }
    el.addEventListener('wheel', (e) => {
        if (!(mac ? e.metaKey : e.ctrlKey)) flash(`${mac ? '⌘' : 'Ctrl'} 키를 누른 채 휠을 굴리면 확대됩니다`)
    }, { passive: true })
    el.addEventListener('touchmove', (e) => {
        if (e.touches.length === 1) flash('두 손가락으로 지도를 움직일 수 있습니다')
    }, { passive: true })

    // 표식 옆 회사 이름표
    if (label) {
        const tag = document.createElement('div')
        tag.className = 'loc-tag'
        tag.textContent = label
        map.addOverlay(new Overlay({ element: tag, position: fromLonLat(at), positioning: 'bottom-center', offset: [0, -18], stopEvent: false }))
    }
}
