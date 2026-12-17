import Feature from 'ol/Feature'
import Map from 'ol/Map'
import Overlay from 'ol/Overlay'
import View from 'ol/View'
import { defaults as defaultControls } from 'ol/control/defaults'
import Point from 'ol/geom/Point'
import { defaults as defaultInteractions } from 'ol/interaction/defaults'
import MouseWheelZoom from 'ol/interaction/MouseWheelZoom'
import { platformModifierKeyOnly } from 'ol/events/condition'
import VectorLayer from 'ol/layer/Vector'
import { fromLonLat } from 'ol/proj'
import VectorSource from 'ol/source/Vector'
import { Fill, RegularShape, Stroke, Style } from 'ol/style'
import { createBaseLayer } from './basemap'

/** 찾아오는 길 지도 — 확대·축소 단추, 휠 확대는 Ctrl(맥은 ⌘)을 누를 때만(페이지 스크롤을 빼앗지 않게) */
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

    const map = new Map({
        target: el,
        layers: [
            createBaseLayer('Base', key, (broken) => el.classList.toggle('is-broken', broken)),
            new VectorLayer({ className: 'loc-pin', source: new VectorSource({ features: [marker] }) }),
        ],
        view: new View({ center: fromLonLat(at), zoom: 17, minZoom: 7, maxZoom: 19 }),
        controls: defaultControls({ rotate: false, attributionOptions: { collapsible: false } }),
        interactions: defaultInteractions({ mouseWheelZoom: false, altShiftDragRotate: false, pinchRotate: false }).extend([
            new MouseWheelZoom({ condition: platformModifierKeyOnly }),
        ]),
    })

    // 표식 옆 회사 이름표
    if (label) {
        const tag = document.createElement('div')
        tag.className = 'loc-tag'
        tag.textContent = label
        map.addOverlay(new Overlay({ element: tag, position: fromLonLat(at), positioning: 'bottom-center', offset: [0, -18], stopEvent: false }))
    }
}
