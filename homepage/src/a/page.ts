import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import './a.css'
import { ArrowRight, Boxes, Code, createIcons, Database, Layers, Mail, MapPin, Menu, Navigation, Phone, Workflow } from 'lucide'
import { CLIENTS, esc, HISTORY, KAKAO_MAP_URL, MILESTONES, SERVICES, SITE, TEAMS, type ServiceIcon } from '../content'
import { heroArt } from './heroArt'
import { mountLocationMap } from '../locationMap'

const BRAND = '#1F5A8C' // 로고의 파랑
/** 사업이 있는 해와 건수 — 최근 해부터 */
const YEARS = HISTORY.map((y) => ({ year: y.year, count: y.items.filter((i) => !i.milestone).length })).filter((y) => y.count > 0)
const ICON: Record<ServiceIcon, string> = { engine: 'layers', open: 'code', db: 'database', auto: 'workflow', data: 'boxes' }
/** 연도 하나의 사업 목록 */
function yearItems(year: number): string {
    const items = HISTORY.find((y) => y.year === year)?.items.filter((i) => !i.milestone) ?? []
    return items
        .map((i) => `<li class="a-proj"><h3>${esc(i.title)}</h3>${i.details?.length ? `<p>${i.details.map(esc).join('<br>')}</p>` : ''}</li>`)
        .join('')
}

const SLOGAN = '<h1 class="a-slogan">GIS에 기술을<br>The<span class="a-slogan__plus">[+]</span> 더하다</h1>'
const LEAD = '<p class="a-top__lead">축적된 공간정보 기술력과 현장 경험으로 <br>공공 행정의 내일을 설계하는 GIS 전문기업, 시스넷입니다.</p>'
const CTA = '<div class="a-top__cta"><a class="a-btn a-btn--light" href="#business">사업분야 보기<i data-lucide="arrow-right"></i></a><a class="a-btn a-btn--ghost" href="#visit">문의하기</a></div>'

/** 첫 화면 — 진한 남색 바탕에 대표 문구, 오른쪽에 GIS 세 층 그림 */
function hero(): string {
    return `<section class="a-top"><div class="a-wrap a-top__in"><div>${SLOGAN}${LEAD}${CTA}</div>${heroArt()}</div></section>`
}

export function mount(root: HTMLElement, key: string | undefined): void {
    root.innerHTML = `
<header class="a-bar" data-bar>
  <div class="a-wrap a-bar__in">
    <a class="a-logo" href="#top" aria-label="${esc(SITE.name)} 처음으로"><img src="/logo.png" alt="" width="181" height="37"></a>
    <nav id="a-nav" class="a-nav">
      <a href="#business">사업분야</a><a href="#record">사업실적</a><a href="#company">회사소개</a><a href="#visit">오시는 길</a>
    </nav>
    <a class="a-bar__tel" href="tel:${SITE.tel}"><i data-lucide="phone"></i>${SITE.tel}</a>
    <button class="a-bar__menu" type="button" aria-label="메뉴 열기" aria-controls="a-nav" aria-expanded="false"><i data-lucide="menu"></i></button>
  </div>
</header>

<main id="top">
  ${hero()}

  <section id="business" class="a-sec a-wrap">
    <h2>사업분야</h2>
    <p class="a-sec__lead">공간정보 전 분야에 걸친 기술력으로 시스템 구축부터 데이터 구축, 운영까지 책임집니다.</p>
    <ul class="a-cards">
      ${SERVICES.map(
          (s) => `<li class="a-card"><span class="a-card__icon"><i data-lucide="${ICON[s.icon]}"></i></span><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p></li>`,
      ).join('')}
    </ul>
  </section>

  <section id="record" class="a-sec a-sec--tint">
    <div class="a-wrap">
      <div class="a-record__head">
        <h2>사업실적</h2>
        <p>${CLIENTS.map(esc).join(', ')} 등 주요 공공기관과 함께 공간정보 사업을 수행하고 있습니다.</p>
      </div>
      <div class="a-record">
        <div class="a-record__years" role="tablist" aria-label="연도 고르기">
          ${YEARS.map((y, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-year="${y.year}">${y.year}</button>`).join('')}
        </div>
        <ul class="a-record__list" role="tabpanel" data-year-list>${yearItems(YEARS[0].year)}</ul>
      </div>
    </div>
  </section>

  <section id="company" class="a-sec a-wrap a-company">
    <div>
      <h2>회사소개</h2>
      <p class="a-sec__lead">${esc(SITE.name)}는 광주 본사와 세종 연구소를 거점으로 GIS 시스템 개발, 공간 DB 구축, 데이터 분석 서비스를 제공하는 공간정보 전문기업입니다. ${TEAMS.map(esc).join(', ')}이 고객의 공간정보 업무를 함께합니다.</p>
    </div>
    <ol class="a-steps">
      ${MILESTONES.map((m) => `<li><span>${m.year}</span>${esc(m.title)}</li>`).join('')}
    </ol>
  </section>

  <section id="visit" class="a-sec a-sec--tint">
    <div class="a-wrap a-visit">
      <div id="a-loc" class="a-visit__map" role="img" aria-label="본사 위치 지도"></div>
      <div class="a-visit__info">
        <h2>오시는 길</h2>
        <dl>
          <div><dt><i data-lucide="map-pin"></i>본사</dt><dd>(${SITE.zip}) ${esc(SITE.address)}</dd></div>
          <div><dt><i data-lucide="map-pin"></i>연구소</dt><dd>${esc(SITE.lab)}</dd></div>
          <div><dt><i data-lucide="phone"></i>전화</dt><dd><a href="tel:${SITE.tel}">${SITE.tel}</a></dd></div>
          <div><dt><i data-lucide="mail"></i>이메일</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></div>
        </dl>
        <a class="a-btn a-btn--solid" href="${KAKAO_MAP_URL}" target="_blank" rel="noopener"><i data-lucide="navigation"></i>카카오맵 길찾기</a>
      </div>
    </div>
  </section>
</main>

<footer class="a-foot">
  <div class="a-wrap">${esc(SITE.name)} · ${esc(SITE.address)} · ${SITE.tel}<br>© ${new Date().getFullYear()} ${SITE.nameEn}</div>
</footer>`

    createIcons({ icons: { ArrowRight, Boxes, Code, Database, Layers, Mail, MapPin, Menu, Navigation, Phone, Workflow }, attrs: { 'aria-hidden': 'true' } })

    const loc = document.getElementById('a-loc')
    if (loc) mountLocationMap(loc, key, SITE.office, BRAND, '시스넷 · 광주CGI센터 405호')

    // 휴대폰 메뉴
    const bar = document.querySelector<HTMLElement>('[data-bar]')
    const btn = document.querySelector<HTMLButtonElement>('.a-bar__menu')
    const setMenu = (open: boolean): void => {
        bar?.classList.toggle('is-open', open)
        btn?.setAttribute('aria-expanded', String(open))
        btn?.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기')
    }
    btn?.addEventListener('click', () => setMenu(!bar?.classList.contains('is-open')))
    document.querySelectorAll('#a-nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)))
    window.addEventListener('scroll', () => bar?.classList.toggle('is-scrolled', window.scrollY > 8), { passive: true })

    // 연도 고르기
    const list = document.querySelector<HTMLElement>('[data-year-list]')
    document.querySelectorAll<HTMLButtonElement>('[data-year]').forEach((b) =>
        b.addEventListener('click', () => {
            if (list) list.innerHTML = yearItems(Number(b.dataset.year))
            document.querySelectorAll('[data-year]').forEach((x) => x.setAttribute('aria-selected', String(x === b)))
        }),
    )
}
