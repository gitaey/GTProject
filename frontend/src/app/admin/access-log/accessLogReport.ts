// 접속 로그 → 한글 보고서. 기간 통계(GET /api/access-log/summary)를 받아 차트 그림(canvas)과 표로 보고서 내용을 만든다.
// 서식은 서버(HwpxReportWriter)가 정하고, 여기서는 무엇을 어떤 순서로 쓸지만 정한다.
import type { HwpxBlock, HwpxReport } from '@/lib/hwpxReport'
import { drawBarChart, drawHorizontalBarChart, drawLineChart } from '@/lib/reportCharts'

export interface AccessLogSummary {
    from: string
    to: string
    total: number
    userCount: number
    daily: { date: string; count: number }[]
    /** 0~23시, 길이 24 */
    hourly: number[]
    users: { userId: string; count: number }[]
    pages: { path: string; title: string | null; count: number }[]
}

/* ───────── 기간(한국 날짜 'YYYY-MM-DD') ───────── */

export type ReportPeriod = 'last7' | 'last30' | 'thisMonth' | 'lastMonth' | 'custom'

export const PERIOD_OPTIONS: { value: ReportPeriod; label: string }[] = [
    { value: 'last7', label: '최근 7일' },
    { value: 'last30', label: '최근 30일' },
    { value: 'thisMonth', label: '이번 달' },
    { value: 'lastMonth', label: '지난 달' },
    { value: 'custom', label: '직접 고르기' },
]

/** 서버 한도와 같게 */
export const MAX_REPORT_DAYS = 366

export function kstToday(now: Date = new Date()): string {
    // en-CA 형식은 YYYY-MM-DD
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul' }).format(now)
}

function toUtc(day: string): Date {
    const [y, m, d] = day.split('-').map(Number)
    return new Date(Date.UTC(y, m - 1, d))
}

function fromUtc(date: Date): string {
    return date.toISOString().slice(0, 10)
}

export function addDays(day: string, n: number): string {
    const d = toUtc(day)
    d.setUTCDate(d.getUTCDate() + n)
    return fromUtc(d)
}

export function daysBetween(from: string, to: string): number {
    return Math.round((toUtc(to).getTime() - toUtc(from).getTime()) / 86_400_000) + 1
}

/** 고른 기간 → [시작일, 종료일](양 끝 포함) */
export function periodRange(period: Exclude<ReportPeriod, 'custom'>, today: string): [string, string] {
    const [y, m] = today.split('-').map(Number)
    switch (period) {
        case 'last7':
            return [addDays(today, -6), today]
        case 'last30':
            return [addDays(today, -29), today]
        case 'thisMonth':
            return [fromUtc(new Date(Date.UTC(y, m - 1, 1))), today]
        case 'lastMonth':
            return [fromUtc(new Date(Date.UTC(y, m - 2, 1))), fromUtc(new Date(Date.UTC(y, m - 1, 0)))]
    }
}

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

function weekday(day: string): string {
    return WEEKDAYS[toUtc(day).getUTCDay()]
}

/** '2026-12-05' → '12/5' */
function shortDate(day: string): string {
    const [, m, d] = day.split('-').map(Number)
    return `${m}/${d}`
}

function percent(part: number, whole: number): string {
    return whole > 0 ? ((part * 100) / whole).toFixed(1) : '0.0'
}

function kstNowLabel(now: Date): string {
    const time = new Intl.DateTimeFormat('ko-KR', {
        timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', hour12: false,
    }).format(now)
    return `${kstToday(now)} ${time}`
}

/** 화면 이름: 기록된 제목이 경로와 다르면 제목, 아니면 경로 */
function pageName(p: { path: string; title: string | null }): string {
    return p.title && p.title !== p.path ? p.title : p.path
}

/* ───────── 보고서 만들기 ───────── */

/** 표 줄이 이보다 많으면 일별 표는 싣지 않고 차트만 */
const DAILY_TABLE_MAX_DAYS = 62
const CHART_TOP = 10

export function buildAccessLogReport(s: AccessLogSummary, author: string, now: Date = new Date()): HwpxReport {
    const days = s.daily.length
    const blocks: HwpxBlock[] = []
    let no = 1
    let fig = 1
    const heading = (text: string) => blocks.push({ type: 'heading', text: `${no++}. ${text}` })
    const figure = (image: string, caption: string) => blocks.push({ type: 'image', image, text: `그림 ${fig++}. ${caption}` })

    heading('개요')
    blocks.push({
        type: 'paragraph',
        text: `이 보고서는 ${s.from} ~ ${s.to}(${days}일) 동안의 관리 화면 접속 기록을 정리한 것입니다.`,
    })

    if (s.total === 0) {
        blocks.push({ type: 'paragraph', text: '이 기간에는 접속 기록이 없습니다.' })
    } else {
        const busiestDay = s.daily.reduce((a, b) => (b.count > a.count ? b : a))
        const busiestHour = s.hourly.reduce((best, c, h) => (c > s.hourly[best] ? h : best), 0)
        const activeDays = s.daily.filter((d) => d.count > 0).length
        const topUser = s.users[0]
        const topPage = s.pages[0]

        const summary: string[] = [
            `전체 접속은 ${s.total.toLocaleString()}건이며, ${s.userCount.toLocaleString()}명이 접속했습니다.`,
            `하루 평균 ${(s.total / days).toFixed(1)}건이고, 접속이 있었던 날은 ${activeDays}일입니다.`,
            `가장 많이 접속한 날은 ${busiestDay.date}(${weekday(busiestDay.date)}) ${busiestDay.count.toLocaleString()}건입니다.`,
            `가장 붐빈 시간대는 ${busiestHour}시대(${s.hourly[busiestHour].toLocaleString()}건)입니다.`,
        ]
        if (topUser) summary.push(`가장 많이 접속한 사용자는 ${topUser.userId}(${topUser.count.toLocaleString()}건)입니다.`)
        if (topPage) summary.push(`가장 많이 본 화면은 '${pageName(topPage)}'(${topPage.count.toLocaleString()}건)입니다.`)
        blocks.push({ type: 'bullets', items: summary })

        blocks.push({
            type: 'table',
            columns: ['구분', '값'],
            rows: [
                ['조회 기간', `${s.from} ~ ${s.to} (${days}일)`],
                ['전체 접속', `${s.total.toLocaleString()}건`],
                ['접속 사용자', `${s.userCount.toLocaleString()}명`],
                ['하루 평균', `${(s.total / days).toFixed(1)}건`],
                ['최다 접속일', `${busiestDay.date} (${busiestDay.count.toLocaleString()}건)`],
                ['최다 시간대', `${busiestHour}시대 (${s.hourly[busiestHour].toLocaleString()}건)`],
            ],
            align: ['center', 'center'],
            widths: [3, 7],
        })

        // 일별 추이 — 한 달 이내는 막대, 길면 꺾은선
        heading('일별 접속 추이')
        const dayLabels = s.daily.map((d) => shortDate(d.date))
        const dayValues = s.daily.map((d) => d.count)
        figure(
            days <= 31 ? drawBarChart({ labels: dayLabels, values: dayValues }) : drawLineChart({ labels: dayLabels, values: dayValues }),
            '일별 접속 수',
        )
        if (days <= DAILY_TABLE_MAX_DAYS) {
            blocks.push({
                type: 'table',
                columns: ['날짜', '요일', '접속 수', '비율(%)'],
                rows: s.daily.map((d) => [d.date, weekday(d.date), d.count.toLocaleString(), percent(d.count, s.total)]),
                footer: ['합계', '', s.total.toLocaleString(), '100.0'],
                align: ['center', 'center', 'right', 'right'],
                widths: [3, 2, 3, 3],
            })
        } else {
            blocks.push({ type: 'note', text: `※ 기간이 ${DAILY_TABLE_MAX_DAYS}일보다 길어 일별 표는 싣지 않았습니다.` })
        }

        heading('시간대별 접속')
        figure(
            drawBarChart({ labels: s.hourly.map((_, h) => `${h}시`), values: s.hourly }, { color: '#ED7D31' }),
            '시간대별 접속 수(0~23시)',
        )

        heading('사용자별 접속')
        const topUsers = s.users.slice(0, CHART_TOP)
        figure(
            drawHorizontalBarChart({ labels: topUsers.map((u) => u.userId), values: topUsers.map((u) => u.count) }, { unit: '건', color: '#70AD47' }),
            `사용자별 접속 수(상위 ${topUsers.length}명)`,
        )
        blocks.push({
            type: 'table',
            columns: ['순위', '사용자 ID', '접속 수', '비율(%)'],
            rows: s.users.map((u, i) => [String(i + 1), u.userId, u.count.toLocaleString(), percent(u.count, s.total)]),
            align: ['center', 'left', 'right', 'right'],
            widths: [1, 5, 2, 2],
        })

        heading('많이 본 화면')
        const topPages = s.pages.slice(0, CHART_TOP)
        figure(
            drawHorizontalBarChart({ labels: topPages.map(pageName), values: topPages.map((p) => p.count) }, { unit: '건', color: '#5B9BD5' }),
            `화면별 접속 수(상위 ${topPages.length}개)`,
        )
        blocks.push({
            type: 'table',
            columns: ['순위', '화면', '경로', '접속 수', '비율(%)'],
            rows: s.pages.map((p, i) => [String(i + 1), p.title ?? '-', p.path, p.count.toLocaleString(), percent(p.count, s.total)]),
            align: ['center', 'left', 'left', 'right', 'right'],
            widths: [1, 4, 4, 2, 2],
        })
    }

    blocks.push({
        type: 'note',
        text: '※ 접속 로그 화면에서 자동으로 만든 보고서입니다. 접속 시각은 기록된 한국 시각 기준이며, 사용자·화면 표는 많은 순 상위 일부만 담았습니다.',
    })

    return {
        title: '접속 로그 보고서',
        subtitle: `기간 ${s.from} ~ ${s.to} · 작성 ${kstNowLabel(now)} · 작성자 ${author}`,
        fileName: `접속로그_보고서_${s.from}_${s.to}`,
        blocks,
    }
}
