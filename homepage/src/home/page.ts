import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import './home.css'
import { ArrowRight, Boxes, Code, createIcons, Database, Layers, Mail, MapPin, Menu, Navigation, Phone, Workflow, X } from 'lucide'
import { companySection } from './company'
import { CLIENTS, esc, HISTORY, KAKAO_MAP_URL, PROJECT_COUNT, SERVICES, SITE, type ServiceIcon } from '../content'
import { mountLocationMap } from '../locationMap'
import { mountTwin, twinMarkup } from './twin'

const SIGNAL = '#5EC4FF' // 로고 하늘색을 밝힌 신호색
/** 밝은 테마 시안(임시) — ?theme=1 첫 화면만 어둡게 / ?theme=2 전부 밝게 */
const THEME = ({ '1': 't-mixed', '2': 't-light' } as Record<string, string>)[new URLSearchParams(window.location.search).get('theme') ?? '']
const YEARS = HISTORY.map((y) => ({ year: y.year, count: y.items.filter((i) => !i.milestone).length })).filter((y) => y.count > 0)
const FIRST_YEAR = YEARS[YEARS.length - 1].year
const ICON: Record<ServiceIcon, string> = { engine: 'layers', open: 'code', db: 'database', auto: 'workflow', data: 'boxes' }

function yearItems(year: number): string {
    const items = HISTORY.find((y) => y.year === year)?.items.filter((i) => !i.milestone) ?? []
    return items
        .map((i, n) => `<li style="--i:${n}"><h3>${esc(i.title)}</h3>${i.details?.length ? `<p>${i.details.map(esc).join('<br>')}</p>` : ''}</li>`)
        .join('')
}

/** B안 — 어두운 바탕, 첫 화면에 3차원으로 눕힌 위성지도 판(디지털 트윈) */
export function mount(root: HTMLElement, key: string | undefined): void {
    document.body.classList.add('b-body')
    if (THEME) document.documentElement.classList.add(THEME)
    root.innerHTML = `
<a class="b-skip" href="#top">본문 바로가기</a>
<header class="b-bar" data-bar>
  <div class="b-wrap b-bar__in">
    <a class="b-logo" href="#top" aria-label="${esc(SITE.name)} 처음으로"><img src="/logo.png" alt="" width="181" height="37"><img class="b-logo__text" src="/logo.png" alt="" width="181" height="37"></a>
    <nav id="b-nav" class="b-nav" aria-label="주 메뉴">
      <a href="#business">사업분야</a><a href="#record">사업실적</a><a href="#company">회사소개</a><a href="#visit">문의·오시는 길</a>
      <a class="b-nav__contact" href="tel:${SITE.tel}"><i data-lucide="phone"></i>전화 ${SITE.tel}</a>
      <a class="b-nav__contact" href="mailto:${SITE.email}"><i data-lucide="mail"></i>${SITE.email}</a>
    </nav>
    <a class="b-bar__tel" href="tel:${SITE.tel}"><i data-lucide="phone"></i>${SITE.tel}</a>
    <button class="b-bar__menu" type="button" aria-label="메뉴 열기" aria-controls="b-nav" aria-expanded="false"><i data-lucide="menu"></i><i data-lucide="x"></i></button>
  </div>
</header>

<main id="top" tabindex="-1">
  <section class="b-hero" data-hero>
    ${twinMarkup()}
    <div class="b-wrap b-hero__text">
      <h1 class="b-slogan"><span class="b-sr">GIS에 기술을 더하다</span><span aria-hidden="true">GIS에 기술을<br>The<span class="b-slogan__plus">[+]</span> 더하다</span></h1>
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
        <p><strong>${FIRST_YEAR}년부터 ${PROJECT_COUNT}건</strong>의 공간정보 사업을 ${CLIENTS.map(esc).join(', ')} 등 주요 공공기관과 함께 수행해 왔습니다.</p>
      </div>
      <div class="b-record">
        <div class="b-record__side">
          <p class="b-record__year" aria-hidden="true" data-year-big>${YEARS[0].year}</p>
          <div class="b-years" role="tablist" aria-label="연도 고르기">
            ${YEARS.map(
                (y, i) =>
                    `<button type="button" role="tab" id="b-year-${y.year}" aria-controls="b-year-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-year="${y.year}">${y.year}</button>`,
            ).join('')}
          </div>
        </div>
        <ul class="b-projects" id="b-year-panel" role="tabpanel" aria-labelledby="b-year-${YEARS[0].year}" data-year-list>${yearItems(YEARS[0].year)}</ul>
      </div>
    </div>
  </section>

  ${companySection()}

  <section id="visit" class="b-sec b-sec--panel">
    <div class="b-wrap b-visit">
      <div id="b-loc" class="b-visit__map" role="region" aria-label="본사 위치 지도"></div>
      <div>
        <h2>문의·오시는 길</h2>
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

    createIcons({ icons: { ArrowRight, Boxes, Code, Database, Layers, Mail, MapPin, Menu, Navigation, Phone, Workflow, X }, attrs: { 'aria-hidden': 'true' } })
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const hero = root.querySelector<HTMLElement>('[data-hero]')
    if (hero) mountTwin(hero, key)
    const loc = document.getElementById('b-loc')
    if (loc) mountLocationMap(loc, key, SITE.office, THEME ? '#1668B8' : SIGNAL, '시스넷 · 광주CGI센터 405호')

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
    // Esc로 닫고 초점은 메뉴 단추로 돌려준다
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || !bar?.classList.contains('is-open')) return
        setMenu(false)
        btn?.focus()
    })
    // is-scrolled: 조금이라도 내리면 / is-past: 첫 화면을 지나면(첫 화면만 어두운 시안에서 머리줄을 밝힐 때)
    const onScroll = (): void => {
        bar?.classList.toggle('is-scrolled', window.scrollY > 8)
        bar?.classList.toggle('is-past', !!hero && window.scrollY >= hero.offsetHeight - 72)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    // 연도 고르기 — 탭: 화살표·Home·End로 옮기면 바로 그해를 보여 준다
    const list = document.querySelector<HTMLElement>('[data-year-list]')
    const big = document.querySelector<HTMLElement>('[data-year-big]')
    const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-year]'))
    const select = (b: HTMLButtonElement): void => {
        if (b.getAttribute('aria-selected') === 'true') return
        if (list) {
            const from = list.offsetHeight
            list.classList.add('is-swap') // 바꿀 때만 위에서부터 차례로 나타남(처음 그림은 그대로)
            list.innerHTML = yearItems(Number(b.dataset.year))
            list.setAttribute('aria-labelledby', b.id)
            // 건수가 달라 높이가 바뀌면 아래 내용이 튀지 않게 높이를 부드럽게 바꾼다
            const to = list.offsetHeight
            if (!still && from !== to) {
                list.style.overflow = 'hidden'
                list.animate([{ height: `${from}px` }, { height: `${to}px` }], { duration: 320, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }).onfinish =
                    () => (list.style.overflow = '')
            }
        }
        if (big) big.textContent = b.dataset.year ?? ''
        tabs.forEach((x) => {
            x.setAttribute('aria-selected', String(x === b))
            x.tabIndex = x === b ? 0 : -1
        })
    }
    tabs.forEach((b, i) => {
        b.addEventListener('click', () => select(b))
        b.addEventListener('keydown', (e) => {
            const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key]
            if (to === undefined) return
            e.preventDefault()
            const next = tabs[(to + tabs.length) % tabs.length]
            next.focus()
            select(next)
        })
    })
}
