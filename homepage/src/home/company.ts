import { esc, MILESTONES, SITE, TEAMS } from '../content'

const FOUNDED = MILESTONES.find((m) => m.title.includes('설립'))?.year
const INTRO = `${FOUNDED}년 설립한 ${esc(SITE.name)}는 광주 본사와 세종 연구소를 거점으로 GIS 시스템 개발, 공간 DB 구축, 데이터 분석 서비스를 제공하는 공간정보 전문기업입니다. ${TEAMS.map(esc).join(', ')}이 고객의 공간정보 업무를 함께합니다.`

/** 인증·등록(설립은 소개 문장에) — 최근 것부터 */
const CERTS: { title: string; sub: string; year: number }[] = [
    { title: '벤처기업', sub: '벤처기업 확인', year: 2019 },
    { title: '직접생산확인', sub: '공간정보데이터베이스 및 시스템구축', year: 2018 },
    { title: '직접생산확인', sub: '전산업무(소프트웨어 개발)', year: 2018 },
    { title: '소프트웨어 사업자', sub: '소프트웨어 사업자 신고', year: 2018 },
]

/** 회사소개 — 소개 문장 + 인증 목록(가는 선 위에 연도·이름·설명만) */
export function companySection(): string {
    return `<section id="company" class="b-sec b-wrap">
    <div class="b-head b-head--plain">
      <h2>회사소개</h2>
      <p>${INTRO}</p>
    </div>
    <ul class="c-certs">${CERTS.map(
        (c) => `<li><span>${c.year}</span><h3>${esc(c.title)}</h3><p>${esc(c.sub)}</p></li>`,
    ).join('')}</ul>
  </section>`
}
