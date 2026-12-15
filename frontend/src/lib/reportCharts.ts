/*
 * 보고서용 차트 그림 — 브라우저 canvas에 그려 PNG(data URL)로 돌려준다. 한글 보고서의 image 조각에 그대로 넣는다.
 * 서버(운영 컨테이너)에는 한글 글꼴이 없어 서버가 그리면 글자가 네모로 깨지므로, 글꼴이 있는 브라우저가 그린다.
 * 인쇄물에 들어가므로 화면 테마와 상관없이 항상 흰 바탕·어두운 글자로 그린다.
 */

export interface ChartSeries {
    labels: string[]
    values: number[]
}

export interface ChartOptions {
    /** 그림 픽셀 크기(기본 1200×520 — 본문 폭(약 15cm)에 넣으면 글자가 8~9pt쯤으로 보인다) */
    width?: number
    height?: number
    /** 막대·선 색 */
    color?: string
    /** 값 뒤에 붙일 단위(예: '건') */
    unit?: string
}

const FONT_FAMILY = "'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans KR', 'Nanum Gothic', sans-serif"
const DEFAULT_COLOR = '#4472C4'
const TEXT = '#333333'
const MUTED = '#777777'
const GRID = '#E3E3E3'
const AXIS = '#999999'

function createCanvas(width: number, height: number): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('이 브라우저에서는 차트를 그릴 수 없습니다.')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)
    return { canvas, ctx }
}

function font(px: number, bold = false): string {
    return `${bold ? '600 ' : ''}${px}px ${FONT_FAMILY}`
}

/** 눈금이 깔끔하게 떨어지는 최댓값과 간격(1·2·5×10^n) */
function niceScale(max: number, ticks = 5): { max: number; step: number } {
    if (max <= 0) return { max: ticks, step: 1 }
    const raw = max / ticks
    const pow = Math.pow(10, Math.floor(Math.log10(raw)))
    const step = [1, 2, 5, 10].map((m) => m * pow).find((s) => s >= raw) ?? 10 * pow
    const niceStep = Math.max(1, step)
    return { max: Math.ceil(max / niceStep) * niceStep, step: niceStep }
}

/** 폭을 넘으면 말줄임(…) */
function fitText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
    if (ctx.measureText(text).width <= maxWidth) return text
    let s = text
    while (s.length > 1 && ctx.measureText(s + '…').width > maxWidth) s = s.slice(0, -1)
    return s + '…'
}

interface Plot {
    left: number
    top: number
    width: number
    height: number
    max: number
}

/** 세로 축(눈금선 + 숫자) */
function drawYAxis(ctx: CanvasRenderingContext2D, plot: Plot, step: number): void {
    ctx.font = font(22)
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'
    for (let v = 0; v <= plot.max; v += step) {
        const y = plot.top + plot.height - (v / plot.max) * plot.height
        ctx.strokeStyle = v === 0 ? AXIS : GRID
        ctx.lineWidth = v === 0 ? 2 : 1
        ctx.beginPath()
        ctx.moveTo(plot.left, Math.round(y) + 0.5)
        ctx.lineTo(plot.left + plot.width, Math.round(y) + 0.5)
        ctx.stroke()
        ctx.fillStyle = MUTED
        ctx.fillText(v.toLocaleString(), plot.left - 12, y)
    }
}

/** 가로 축 글자 — 겹치면 몇 개씩 건너뛴다 */
function drawXLabels(ctx: CanvasRenderingContext2D, plot: Plot, labels: string[], centerOf: (i: number) => number): void {
    ctx.font = font(22)
    ctx.fillStyle = MUTED
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    const widest = Math.max(...labels.map((l) => ctx.measureText(l).width), 1)
    const slot = plot.width / Math.max(labels.length, 1)
    const every = Math.max(1, Math.ceil((widest + 16) / slot))
    labels.forEach((label, i) => {
        if (i % every === 0) ctx.fillText(label, centerOf(i), plot.top + plot.height + 12)
    })
}

/** 세로 막대 차트(일별·시간대별 등) */
export function drawBarChart(series: ChartSeries, opts: ChartOptions = {}): string {
    const width = opts.width ?? 1200
    const height = opts.height ?? 520
    const { canvas, ctx } = createCanvas(width, height)
    const n = series.values.length
    const { max, step } = niceScale(Math.max(0, ...series.values))
    const plot: Plot = { left: 90, top: 40, width: width - 120, height: height - 100, max }
    drawYAxis(ctx, plot, step)

    const slot = plot.width / Math.max(n, 1)
    const barW = Math.max(2, slot * 0.62)
    const color = opts.color ?? DEFAULT_COLOR
    const showValues = n <= 31
    series.values.forEach((v, i) => {
        const h = (v / max) * plot.height
        const x = plot.left + slot * i + (slot - barW) / 2
        const y = plot.top + plot.height - h
        ctx.fillStyle = color
        ctx.fillRect(x, y, barW, h)
        if (showValues && v > 0) {
            ctx.font = font(n > 20 ? 18 : 22, true)
            ctx.fillStyle = TEXT
            ctx.textAlign = 'center'
            ctx.textBaseline = 'bottom'
            ctx.fillText(v.toLocaleString(), x + barW / 2, y - 6)
        }
    })
    drawXLabels(ctx, plot, series.labels, (i) => plot.left + slot * i + slot / 2)
    return canvas.toDataURL('image/png')
}

/** 꺾은선 차트(긴 기간의 추이) */
export function drawLineChart(series: ChartSeries, opts: ChartOptions = {}): string {
    const width = opts.width ?? 1200
    const height = opts.height ?? 520
    const { canvas, ctx } = createCanvas(width, height)
    const n = series.values.length
    const { max, step } = niceScale(Math.max(0, ...series.values))
    const plot: Plot = { left: 90, top: 40, width: width - 120, height: height - 100, max }
    drawYAxis(ctx, plot, step)

    const xOf = (i: number) => (n <= 1 ? plot.left + plot.width / 2 : plot.left + (plot.width * i) / (n - 1))
    const yOf = (v: number) => plot.top + plot.height - (v / max) * plot.height
    const color = opts.color ?? DEFAULT_COLOR

    // 아래 면을 옅게 칠하고 위에 선
    ctx.beginPath()
    ctx.moveTo(xOf(0), plot.top + plot.height)
    series.values.forEach((v, i) => ctx.lineTo(xOf(i), yOf(v)))
    ctx.lineTo(xOf(n - 1), plot.top + plot.height)
    ctx.closePath()
    ctx.fillStyle = color + '22'
    ctx.fill()

    ctx.beginPath()
    series.values.forEach((v, i) => (i === 0 ? ctx.moveTo(xOf(i), yOf(v)) : ctx.lineTo(xOf(i), yOf(v))))
    ctx.strokeStyle = color
    ctx.lineWidth = 4
    ctx.lineJoin = 'round'
    ctx.stroke()
    if (n <= 62) {
        ctx.fillStyle = color
        series.values.forEach((v, i) => {
            ctx.beginPath()
            ctx.arc(xOf(i), yOf(v), 5, 0, Math.PI * 2)
            ctx.fill()
        })
    }
    drawXLabels(ctx, plot, series.labels, xOf)
    return canvas.toDataURL('image/png')
}

/** 가로 막대 차트(순위 — 사용자별·화면별). 위에서부터 큰 순서로 넘겨야 한다 */
export function drawHorizontalBarChart(series: ChartSeries, opts: ChartOptions = {}): string {
    const width = opts.width ?? 1200
    const n = series.values.length
    const rowH = 50
    const height = opts.height ?? Math.max(120, 40 + n * rowH + 30)
    const { canvas, ctx } = createCanvas(width, height)
    const labelW = 340
    const valueW = 130
    const left = labelW + 20
    const plotW = width - left - valueW
    const top = 30
    const max = Math.max(1, ...series.values)
    const color = opts.color ?? DEFAULT_COLOR
    const unit = opts.unit ?? ''

    ctx.strokeStyle = AXIS
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(left + 0.5, top - 10)
    ctx.lineTo(left + 0.5, top + n * rowH + 4)
    ctx.stroke()

    series.values.forEach((v, i) => {
        const cy = top + rowH * i + rowH / 2
        ctx.font = font(26)
        ctx.fillStyle = TEXT
        ctx.textAlign = 'right'
        ctx.textBaseline = 'middle'
        ctx.fillText(fitText(ctx, series.labels[i] ?? '', labelW - 10), labelW, cy)

        const w = (v / max) * plotW
        ctx.fillStyle = color
        ctx.fillRect(left + 2, cy - rowH * 0.32, Math.max(w, v > 0 ? 3 : 0), rowH * 0.64)
        ctx.font = font(26, true)
        ctx.fillStyle = TEXT
        ctx.textAlign = 'left'
        ctx.fillText(`${v.toLocaleString()}${unit}`, left + 2 + w + 12, cy)
    })
    return canvas.toDataURL('image/png')
}
