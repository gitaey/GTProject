// 대시보드 → 한글 보고서. (1) 대시보드 카드와 같은 API로 숫자를 다시 모으고(gatherDashboardReportData)
// (2) 순수 함수(buildDashboardReport)가 보고서 내용(제목·문단·표)으로 바꾼다. 서식은 서버가 정한다.
// 권한이 없는 구역은 부르지도 쓰지도 않는다(카드와 같은 규칙). 한 항목이 실패해도 나머지로 보고서를 만든다.
import type { LayerTree } from '@gtp/gis-map/core'
import type { HwpxBlock, HwpxReport } from '@/lib/hwpxReport'
import { apiGet } from './api'
import type { DailyStats } from './BotCard'
import { loadStats } from './BotCard'
import { compactNumber, formatBytes, formatLayerBreakdown, successRatePercent } from './format'
import { formatCycle, isWindStale, kstDateString } from './kst'
import type { GeoTiffItem, MyMapItem, MyMapQuotaInfo, WindFrame } from './MapStatsGrid'
import { latestCycle, loadGeoTiffs, loadMyMaps, loadQuota, loadWindFrames } from './MapStatsGrid'
import { summarizeTree } from './previewTree'
import type { TreeSummary } from './previewTree'
import type { PostItem } from './RecentPostsCard'

/** 받기 결과 — 실패한 항목은 null(보고서에 "불러오지 못함") */
type Got<T> = T | null

export interface DashboardReportScope {
    map: boolean
    blog: boolean
    bot: boolean
}

export interface DashboardReportData {
    /** 작성 시각(보고서에 찍힘) */
    now: Date
    author: string
    scope: DashboardReportScope
    layers: Got<TreeSummary>
    myMaps: Got<MyMapItem[]>
    quota: Got<MyMapQuotaInfo>
    geoTiffs: Got<GeoTiffItem[]>
    windFrames: Got<WindFrame[]>
    posts: Got<PostItem[]>
    botStats: Got<DailyStats>
}

const REPORT_POST_COUNT = 10
const FAILED = '불러오지 못함'

interface PostPage {
    content: PostItem[]
}

function settle<T>(scopeOn: boolean, run: () => Promise<T>): Promise<Got<T>> {
    if (!scopeOn) return Promise.resolve(null)
    return run().catch(() => null)
}

/** 대시보드 카드와 같은 API를 한 번씩 부른다(볼 권한이 있는 구역만). 실패한 항목은 null */
export async function gatherDashboardReportData(
    scope: DashboardReportScope,
    role: string,
    author: string,
    signal: AbortSignal,
): Promise<DashboardReportData> {
    const [layers, myMaps, quota, geoTiffs, windFrames, posts, botStats] = await Promise.all([
        settle(scope.map, () =>
            apiGet<LayerTree>(`/api/layers/tree/permission/${encodeURIComponent(role)}`, { signal }).then(summarizeTree),
        ),
        settle(scope.map, () => loadMyMaps(signal)),
        settle(scope.map, () => loadQuota(signal)),
        settle(scope.map, () => loadGeoTiffs(signal)),
        settle(scope.map, () => loadWindFrames(signal)),
        settle(scope.blog, () =>
            apiGet<PostPage | null>(`/api/posts?page=0&size=${REPORT_POST_COUNT}`, { signal }).then((p) => p?.content ?? []),
        ),
        settle(scope.bot, () => loadStats(signal)),
    ])
    return { now: new Date(), author, scope, layers, myMaps, quota, geoTiffs, windFrames, posts, botStats }
}

function kstTime(now: Date): string {
    return new Intl.DateTimeFormat('ko-KR', {
        timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', hour12: false,
    }).format(now)
}

function postDate(iso: string): string {
    return iso ? iso.slice(0, 10) : ''
}

/* ───────── 표 줄 만들기 ───────── */

function layerRow(layers: Got<TreeSummary>): string[] {
    if (!layers) return ['레이어', FAILED, '']
    return ['레이어', `${layers.layerCount.toLocaleString()}개`, formatLayerBreakdown(layers.groupCount, layers.entries)]
}

function myMapRow(items: Got<MyMapItem[]>, quota: Got<MyMapQuotaInfo>): string[] {
    if (!items) return ['나만의지도', FAILED, '']
    const owned = items.filter((i) => i.owner)
    const features = owned.reduce((sum, i) => sum + (i.featureCount ?? 0), 0)
    const value = quota ? `${owned.length} / ${quota.maxLayers}개` : `${owned.length}개`
    return ['나만의지도', value, `피처 ${compactNumber(features)} · 공유받음 ${items.length - owned.length}`]
}

function geoTiffRow(items: Got<GeoTiffItem[]>): string[] {
    if (!items) return ['GeoTIFF', FAILED, '']
    const ready = items.filter((i) => i.status === 'READY').length
    const bytes = items.reduce((sum, i) => sum + (i.fileSize ?? 0), 0)
    return ['GeoTIFF', `${items.length}개`, `처리 완료 ${ready} · ${formatBytes(bytes)}`]
}

function windRow(frames: Got<WindFrame[]>, now: Date): string[] {
    if (!frames) return ['바람 예보', FAILED, '']
    const cycle = latestCycle(frames)
    if (!cycle) return ['바람 예보', '자료 없음', '']
    const stale = isWindStale(cycle.cycleDate, cycle.cycleHour, now)
    return [
        '바람 예보',
        `${formatCycle(cycle.cycleDate, cycle.cycleHour)} 발표`,
        `예보 ${cycle.frameCount}시간분 · ${stale ? '자료가 오래됨(갱신 확인 필요)' : '최신'}`,
    ]
}

/** 개요 문장 — 받은 숫자로 한두 문장 */
function summaryLines(d: DashboardReportData): string[] {
    const lines: string[] = []
    if (d.scope.map) {
        const parts: string[] = []
        if (d.layers) parts.push(`볼 수 있는 레이어 ${d.layers.layerCount.toLocaleString()}개`)
        if (d.myMaps) parts.push(`나만의지도 ${d.myMaps.filter((i) => i.owner).length}개`)
        if (d.geoTiffs) parts.push(`GeoTIFF ${d.geoTiffs.length}개`)
        if (parts.length > 0) lines.push(`지도: ${parts.join(', ')}를 사용할 수 있습니다.`)
        const cycle = d.windFrames ? latestCycle(d.windFrames) : null
        if (cycle) {
            const stale = isWindStale(cycle.cycleDate, cycle.cycleHour, d.now)
            lines.push(
                `바람 예보: 가장 최근 발표는 ${formatCycle(cycle.cycleDate, cycle.cycleHour)}이며 ` +
                    (stale ? '자료가 오래되어 서버 갱신 상태를 확인해야 합니다.' : '정상적으로 갱신되고 있습니다.'),
            )
        }
    }
    if (d.scope.bot && d.botStats) {
        const rate = successRatePercent(d.botStats.successCount, d.botStats.total)
        lines.push(
            `기빵봇: 오늘 명령 ${d.botStats.total.toLocaleString()}건` + (rate === null ? '' : `, 성공률 ${rate}%`) + '입니다.',
        )
    }
    if (d.scope.blog && d.posts) lines.push(`블로그: 최근 글 ${d.posts.length}건을 정리했습니다.`)
    return lines
}

/** 받은 숫자 → 보고서 내용(순수 함수) */
export function buildDashboardReport(d: DashboardReportData): HwpxReport {
    const date = kstDateString(d.now)
    const blocks: HwpxBlock[] = []
    let no = 1
    const heading = (text: string) => blocks.push({ type: 'heading', text: `${no++}. ${text}` })

    heading('개요')
    blocks.push({
        type: 'paragraph',
        text: `이 보고서는 대시보드의 지도·운영 현황을 ${date} ${kstTime(d.now)} 기준으로 정리한 것입니다.`,
    })
    const lines = summaryLines(d)
    if (lines.length > 0) blocks.push({ type: 'bullets', items: lines })

    if (d.scope.map) {
        heading('지도 현황')
        blocks.push({
            type: 'table',
            columns: ['구분', '현황', '비고'],
            rows: [layerRow(d.layers), myMapRow(d.myMaps, d.quota), geoTiffRow(d.geoTiffs), windRow(d.windFrames, d.now)],
            align: ['center', 'center', 'left'],
            widths: [2, 3, 5],
        })

        if (d.layers && d.layers.entries.some((e) => e.count > 0)) {
            heading('레이어 종류별 현황')
            const entries = [...d.layers.entries].filter((e) => e.count > 0).sort((a, b) => b.count - a.count)
            const total = entries.reduce((sum, e) => sum + e.count, 0)
            blocks.push({
                type: 'table',
                columns: ['종류', '개수', '비율(%)'],
                rows: entries.map((e) => [e.label, e.count.toLocaleString(), ((e.count * 100) / total).toFixed(1)]),
                footer: ['합계', total.toLocaleString(), '100.0'],
                align: ['center', 'right', 'right'],
                widths: [4, 3, 3],
            })
        }
    }

    if (d.scope.bot) {
        heading('기빵봇 오늘 현황')
        if (!d.botStats) {
            blocks.push({ type: 'paragraph', text: `오늘 통계를 ${FAILED}.` })
        } else {
            const s = d.botStats
            const rate = successRatePercent(s.successCount, s.total)
            const byType = Object.entries(s.byType ?? {}).sort((a, b) => b[1] - a[1])
            blocks.push({
                type: 'table',
                columns: ['구분', '건수'],
                rows: [
                    ['전체 명령', s.total.toLocaleString()],
                    ['성공', s.successCount.toLocaleString()],
                    ['실패', s.failCount.toLocaleString()],
                    ['성공률', rate === null ? '-' : `${rate}%`],
                    ...byType.map(([type, count]) => [`종류: ${type}`, count.toLocaleString()]),
                ],
                align: ['center', 'right'],
                widths: [6, 4],
            })
        }
    }

    if (d.scope.blog) {
        heading('최근 블로그 글')
        if (!d.posts) {
            blocks.push({ type: 'paragraph', text: `최근 글을 ${FAILED}.` })
        } else if (d.posts.length === 0) {
            blocks.push({ type: 'paragraph', text: '아직 발행된 글이 없습니다.' })
        } else {
            blocks.push({
                type: 'table',
                columns: ['번호', '제목', '분류', '작성일'],
                rows: d.posts.map((p, i) => [String(i + 1), p.title, p.categoryLabel ?? '', postDate(p.createdAt)]),
                align: ['center', 'left', 'center', 'center'],
                widths: [1, 6, 2, 2],
            })
        }
    }

    blocks.push({
        type: 'note',
        text: '※ 이 보고서는 대시보드에서 자동으로 만들었으며, 수치는 내려받은 시점의 값입니다. 볼 권한이 있는 항목만 담았습니다.',
    })

    return {
        title: '운영 현황 보고서',
        subtitle: `작성일 ${date} ${kstTime(d.now)} · 작성자 ${d.author}`,
        fileName: `운영현황_보고서_${date}`,
        blocks,
    }
}
