import TileLayer from 'ol/layer/Tile'
import OSM from 'ol/source/OSM'
import XYZ from 'ol/source/XYZ'

export type VWorldStyle = 'midnight' | 'Base' | 'white' | 'Satellite'

/** VWorld 스타일별 최대 확대 — 넘으면 타일이 없어 오류가 난다(그 위는 OL이 확대해 그린다) */
const MAX_ZOOM: Record<VWorldStyle, number> = { Base: 19, white: 18, midnight: 18, Satellite: 19 }

/**
 * VWorld 키가 있으면 VWorld 타일, 없으면 OSM.
 * 타일이 하나도 안 오고 오류만 이어지면 onHealth(true)(지도를 숨기고 배경색만), 다시 오면 onHealth(false).
 */
export function createBaseLayer(
    style: VWorldStyle,
    key: string | undefined,
    onHealth?: (broken: boolean) => void,
): TileLayer<XYZ> {
    const source = key
        ? new XYZ({
              url: `https://api.vworld.kr/req/wmts/1.0.0/${key}/${style}/{z}/{y}/{x}.${style === 'Satellite' ? 'jpeg' : 'png'}`,
              attributions: '© VWorld',
              maxZoom: MAX_ZOOM[style],
              crossOrigin: 'anonymous',
          })
        : new OSM({ crossOrigin: 'anonymous' })

    // 키가 도메인에 등록되지 않았거나 서비스가 멈추면 타일이 전부 실패한다 — 빈 회색 지도 대신 배경색만 남긴다
    let failedInRow = 0
    let broken = false
    source.on('tileloadend', () => {
        failedInRow = 0
        if (broken) {
            broken = false
            onHealth?.(false)
        }
    })
    source.on('tileloaderror', () => {
        failedInRow += 1
        if (!broken && failedInRow >= 8) {
            broken = true
            onHealth?.(true)
        }
    })
    return new TileLayer({ source, preload: 1 })
}
