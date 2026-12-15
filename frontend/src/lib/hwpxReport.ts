import { getToken } from '@/stores/authStore'

/*
 * 한글(.hwpx) 보고서 내려받기 — 어느 화면이든 보고서 내용(제목·문단·표)을 만들어 downloadHwpxReport()에 넘기면
 * 백엔드 POST /api/report/hwpx가 같은 서식의 한글 파일을 만들어 돌려주고, 브라우저가 파일로 저장한다.
 * 서식(글꼴 크기·표 모양)은 서버(HwpxReportWriter)가 정한다. 화면은 "무엇을 쓸지"만 정한다.
 */

const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080'

export type HwpxAlign = 'left' | 'center' | 'right'

/** 소제목 */
export interface HwpxHeading {
    type: 'heading'
    text: string
}

/** 본문 문단(줄바꿈 = 문단 나눔) */
export interface HwpxParagraph {
    type: 'paragraph'
    text: string
}

/** 글머리표 목록 */
export interface HwpxBullets {
    type: 'bullets'
    items: string[]
}

/** 표 — 모든 줄의 칸 수는 columns와 같아야 한다. align이 없으면 숫자 칸은 오른쪽, 나머지는 왼쪽 */
export interface HwpxTable {
    type: 'table'
    columns: string[]
    rows: string[][]
    /** 합계 줄(굵게, 바탕색) */
    footer?: string[]
    align?: HwpxAlign[]
    /** 칸 너비 비율(1~100) */
    widths?: number[]
}

/** 작은 회색 안내(※ 등) */
export interface HwpxNote {
    type: 'note'
    text: string
}

/** 그림(차트 등) — PNG·JPEG의 data URL 또는 base64. 한 장 3MB, 모두 합쳐 20MB까지 */
export interface HwpxImage {
    type: 'image'
    image: string
    /** 본문 폭 대비 %(10~100, 기본 100) */
    width?: number
    /** 그림 아래 가운데 설명(예: '그림 1. 일별 접속 수') */
    text?: string
}

export type HwpxBlock = HwpxHeading | HwpxParagraph | HwpxBullets | HwpxTable | HwpxNote | HwpxImage

export interface HwpxReport {
    title: string
    /** 제목 아래 오른쪽 작은 글(작성일·작성자 등) */
    subtitle?: string
    /** 확장자 없는 파일 이름. 없으면 제목 */
    fileName?: string
    blocks: HwpxBlock[]
}

/** 서버 한도(HwpxReportWriter와 같게) — 넘기면 서버가 400으로 거절한다 */
export const HWPX_LIMITS = { blocks: 300, columns: 12, rows: 2000, text: 5000, title: 200, images: 30 } as const

/** 그림이 들어가면 올려 보낼 양이 커서 넉넉히 */
const REQUEST_TIMEOUT_MS = 60_000

/** 저장할 파일 이름: 서버와 같은 규칙(경로·예약 문자 → _, 80자) */
export function hwpxFileName(report: HwpxReport): string {
    const base = report.fileName?.trim() || report.title
    let name = base
        .replace(/[\u0000-\u001f]/g, '')
        .replace(/[\\/:*?"<>|]/g, '_')
        .replace(/\s+/g, ' ')
        .trim()
    if (name.toLowerCase().endsWith('.hwpx')) name = name.slice(0, -5)
    if (!name || /^[._]+$/.test(name)) name = '보고서'
    return name.slice(0, 80) + '.hwpx'
}

/**
 * 보고서를 한글 파일로 만들어 내려받는다. 실패하면 사용자에게 보여 줄 수 있는 문장으로 Error를 던진다.
 * 401이면 로그인 화면으로 보낸다.
 */
export async function downloadHwpxReport(report: HwpxReport): Promise<void> {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
    let res: Response
    try {
        const token = getToken()
        res = await fetch(`${API}/api/report/hwpx`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            body: JSON.stringify(report),
            signal: controller.signal,
        })
    } catch {
        throw new Error(controller.signal.aborted ? '보고서를 만드는 데 시간이 너무 오래 걸립니다.' : '서버에 연결하지 못했습니다.')
    } finally {
        clearTimeout(timer)
    }

    if (res.status === 401) {
        window.location.href = '/login'
        throw new Error('로그인이 필요합니다.')
    }
    if (!res.ok) {
        // 오류는 { success:false, message } 봉투로 온다
        const message = await res
            .json()
            .then((body: { message?: string }) => body.message)
            .catch(() => undefined)
        throw new Error(message || `보고서를 만들지 못했습니다. (HTTP ${res.status})`)
    }

    const blob = await res.blob()
    const url = URL.createObjectURL(blob)
    try {
        const a = document.createElement('a')
        a.href = url
        a.download = hwpxFileName(report)
        document.body.appendChild(a)
        a.click()
        a.remove()
    } finally {
        // 클릭 직후 바로 해제하면 일부 브라우저가 저장을 못 하므로 잠시 뒤에
        setTimeout(() => URL.revokeObjectURL(url), 10_000)
    }
}
