import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import './home.css'
import { ArrowRight, Boxes, Code, createIcons, Database, Layers, Mail, MapPin, Menu, Navigation, Phone, Workflow } from 'lucide'
import { CLIENTS, esc, HISTORY, KAKAO_MAP_URL, MILESTONES, SERVICES, SITE, TEAMS, type ServiceIcon } from '../content'
import { mountLocationMap } from '../locationMap'
import { mountTwin, twinMarkup } from './twin'

const SIGNAL = '#5EC4FF' // 로고 하늘색을 밝힌 신호색
const YEARS = HISTORY.map((y) => ({ year: y.year, count: y.items.filter((i) => !i.milestone).length })).filter((y) => y.count > 0)
const ICON: Record<ServiceIcon, string> = { engine: 'layers', open: 'code', db: 'database', auto: 'workflow', data: 'boxes' }

function yearItems(year: number): string {
    const items = HISTORY.find((y) => y.year === year)?.items.filter((i) => !i.milestone) ?? []
    return items
        .map((i) => `<li><h3>${esc(i.title)}</h3>${i.details?.length ? `<p>${i.details.map(esc).join('<br>')}</p>` : ''}</li>`)
        .join('')
}

/** B안 — 어두운 바탕, 첫 화면에 3차원으로 눕힌 위성지도 판(디지털 트윈) */
export function mount(root: HTMLElement, key: string | undefined): void {
    document.body.classList.add('b-body')
    root.innerHTML = `
<header class="b-bar" data-bar>
  <div class="b-wrap b-bar__in">
    <a class="b-logo" href="#top" aria-label="${esc(SITE.name)} 처음으로"><img src="/logo.png" alt="" width="181" height="37"><img class="b-logo__text" src="/logo.png" alt="" width="181" height="37"></a>
    <nav id="b-nav" class="b-nav">
      <a href="#business">사업분야</a><a href="#record">사업실적</a><a href="#company">회사소개</a><a href="#visit">오시는 길</a>
    </nav>
    <a class="b-bar__tel" href="tel:${SITE.tel}"><i data-lucide="phone"></i>${SITE.tel}</a>
    <button class="b-bar__menu" type="button" aria-label="메뉴 열기" aria-controls="b-nav" aria-expanded="false"><i data-lucide="menu"></i></button>
  </div>
</header>

<main id="top">
  <section class="b-hero" data-hero>
    ${twinMarkup()}
    <div class="b-wrap b-hero__text">
      <h1 class="b-slogan">GIS에 기술을<br>The<span>[+]</span> 더하다</h1>
      <p class="b-hero__lead">축적된 공간정보 기술력과 현장 경험으로 <br>공공 행정의 내일을 설계하는 GIS 전문기업, 시스넷입니다.</p>
      <div class="b-hero__cta">
        <a class="b-btn b-btn--signal" href="#business">사업분야 보기<i data-lucide="arrow-right"></i></a>
        <a class="b-btn" href="#visit">문의하기</a>
      </div>
    </div>
  </section>

  <section id="business" class="b-sec b-wrap">
    <div class="b-head">
      <h2>사업분야</h2>
      <p>공간정보 전 분야에 걸친 기술력으로 시스템 구축부터 데이터 구축, 운영까지 책임집니다.</p>
    </div>
    <ul class="b-fields">
      ${SERVICES.map(
          (s) =>
              `<li><span class="b-fields__icon"><i data-lucide="${ICON[s.icon]}"></i></span><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p></li>`,
      ).join('')}
    </ul>
  </section>

  <section id="record" class="b-sec b-sec--panel">
    <div class="b-wrap">
      <div class="b-head">
        <h2>사업실적</h2>
        <p>${CLIENTS.map(esc).join(', ')} 등 주요 공공기관과 함께 공간정보 사업을 수행하고 있습니다.</p>
      </div>
      <div class="b-record">
        <div class="b-record__side">
          <p class="b-record__year" aria-hidden="true" data-year-big>${YEARS[0].year}</p>
          <div class="b-years" role="tablist" aria-label="연도 고르기">
            ${YEARS.map((y, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-year="${y.year}">${y.year}</button>`).join('')}
          </div>
        </div>
        <ul class="b-projects" role="tabpanel" data-year-list>${yearItems(YEARS[0].year)}</ul>
      </div>
    </div>
  </section>

  <section id="company" class="b-sec b-wrap">
    <div class="b-head">
      <h2>회사소개</h2>
      <p>${esc(SITE.name)}는 광주 본사와 세종 연구소를 거점으로 GIS 시스템 개발, 공간 DB 구축, 데이터 분석 서비스를 제공하는 공간정보 전문기업입니다. ${TEAMS.map(esc).join(', ')}이 고객의 공간정보 업무를 함께합니다.</p>
    </div>
    <ol class="b-time">
      ${MILESTONES.map((m) => `<li><span>${m.year}</span>${esc(m.title)}</li>`).join('')}
    </ol>
  </section>

  <section id="visit" class="b-sec b-sec--panel">
    <div class="b-wrap b-visit">
      <div id="b-loc" class="b-visit__map" role="img" aria-label="본사 위치 지도"></div>
      <div>
        <h2>오시는 길</h2>
        <dl>
          <div><dt><i data-lucide="map-pin"></i>본사</dt><dd>(${SITE.zip}) ${esc(SITE.address)}</dd></div>
          <div><dt><i data-lucide="map-pin"></i>연구소</dt><dd>${esc(SITE.lab)}</dd></div>
          <div><dt><i data-lucide="phone"></i>전화</dt><dd><a href="tel:${SITE.tel}">${SITE.tel}</a></dd></div>
          <div><dt><i data-lucide="mail"></i>이메일</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></div>
        </dl>
        <a class="b-btn b-btn--signal" href="${KAKAO_MAP_URL}" target="_blank" rel="noopener"><i data-lucide="navigation"></i>카카오맵 길찾기</a>
      </div>
    </div>
  </section>
</main>

<footer class="b-foot">
  <div class="b-wrap">${esc(SITE.name)} · ${esc(SITE.address)} · ${SITE.tel}<br>© ${new Date().getFullYear()} ${SITE.nameEn}</div>
</footer>`

    createIcons({ icons: { ArrowRight, Boxes, Code, Database, Layers, Mail, MapPin, Menu, Navigation, Phone, Workflow }, attrs: { 'aria-hidden': 'true' } })

    const hero = root.querySelector<HTMLElement>('[data-hero]')
    if (hero) mountTwin(hero, key)
    const loc = document.getElementById('b-loc')
    if (loc) mountLocationMap(loc, key, SITE.office, SIGNAL, '시스넷 · 광주CGI센터 405호')

    // 휴대폰 메뉴
    const bar = document.querySelector<HTMLElement>('[data-bar]')
    const btn = document.querySelector<HTMLButtonElement>('.b-bar__menu')
    const setMenu = (open: boolean): void => {
        bar?.classList.toggle('is-open', open)
        btn?.setAttribute('aria-expanded', String(open))
        btn?.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기')
    }
    btn?.addEventListener('click', () => setMenu(!bar?.classList.contains('is-open')))
    document.querySelectorAll('#b-nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)))
    window.addEventListener('scroll', () => bar?.classList.toggle('is-scrolled', window.scrollY > 8), { passive: true })

    // 연도 고르기
    const list = document.querySelector<HTMLElement>('[data-year-list]')
    const big = document.querySelector<HTMLElement>('[data-year-big]')
    document.querySelectorAll<HTMLButtonElement>('[data-year]').forEach((b) =>
        b.addEventListener('click', () => {
            if (list) list.innerHTML = yearItems(Number(b.dataset.year))
            if (big) big.textContent = b.dataset.year ?? ''
            document.querySelectorAll('[data-year]').forEach((x) => x.setAttribute('aria-selected', String(x === b)))
        }),
    )
}
