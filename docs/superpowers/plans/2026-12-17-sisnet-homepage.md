# (주)시스넷 홈페이지 초안 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `homepage/`에 정적 회사 홈페이지 초안을 만들고, `gtp-homepage` 컨테이너로 올릴 준비까지 한다.

**Architecture:** Vite + TypeScript(React 없음) 한 장짜리 페이지. 내용은 `content.ts` 한 곳에 모으고, 지도 두 개(첫 화면 배경·오시는 길)는 `ol`로 따로 모듈화. 빌드 결과를 `nginx:alpine` 이미지에 담아 compose 서비스로 띄운다.

**Tech Stack:** Vite 6(서버 node:18 호환), TypeScript 5, ol 9(frontend와 같은 판), nginx:alpine

**Spec:** `docs/superpowers/specs/2026-12-17-sisnet-homepage-design.md`

## Global Constraints
- 비밀값 금지: VWorld 키는 `VITE_VWORLD_API_KEY`(빌드 때)로만, 저장소·문서엔 이름만
- 받지 못한 자료(실적·연혁 일부)는 `example: true`로 두고 화면에 "예시" 표시
- 아이콘은 lucide(정적 사이트라 `lucide` 패키지 SVG), 이모지 금지
- 호스트 포트 49180 → 컨테이너 80, 컨테이너 이름 `gtp-homepage`
- 커밋·푸시는 사용자가 요청할 때만

## Review Focus
- VWorld 키가 없거나 도메인 미등록(타일 401·빈 화면) → 배경이 까맣게 비지 않고 OSM으로 대체되거나 어두운 배경만 남아야 한다 (Task 2에서 키 없이 빌드해 확인)
- 휴대폰 폭(375px) → 표(실적)가 가로로 넘쳐 페이지가 옆으로 밀리면 안 된다 (Task 1 브라우저 확인)
- `prefers-reduced-motion` → 첫 화면 지도가 움직이지 않아야 한다 (Task 2)
- 첫 화면 지도 위에서 스크롤·드래그 → 지도가 휠을 먹어 페이지가 안 내려가면 안 된다(상호작용 끔) (Task 2)
- 메뉴의 구역 이동 → 고정 머리줄에 제목이 가리지 않아야 한다(`scroll-margin-top`) (Task 1)

---

### Task 1: 뼈대와 내용

**Files:** Create `homepage/package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/main.ts`, `src/content.ts`, `src/render.ts`, `src/styles.css`, `.gitignore`

**Interfaces:**
- Produces: `content.ts` — `SITE`(회사명·주소 2곳·전화·이메일·좌표 `office: [lon, lat]`), `SERVICES: Service[]`(4개), `PROJECTS: Project[]`(`{year, client, name, example?}`), `HISTORY: HistoryItem[]`, `TEAMS: string[]`
- Produces: `render.ts` — `renderPage(root: HTMLElement): void`, 지도 자리 `#hero-map`, `#location-map` 엘리먼트를 만든다

- [ ] 문구는 지금 sisnet.kr 그대로(소개문·사업영역 설명·조직 4개·주소·Tel 062-719-3770), 저작권 `COPYRIGHT © SISNET. ALL RIGHTS RESERVED.`
- [ ] 구역: 머리줄(글자 로고·메뉴) → hero → 사업영역 → 실적 → 연혁 → 조직 → 오시는 길 → 꼬리줄
- [ ] 확인: `cd homepage && npm install && npx tsc --noEmit && npm run build` 통과, 개발 서버에서 375px·1280px 둘 다 가로 넘침 없음

### Task 2: 첫 화면 지도

**Files:** Create `homepage/src/heroMap.ts`

**Interfaces:**
- Consumes: `#hero-map`
- Produces: `mountHeroMap(el: HTMLElement, key: string | undefined): void`

- [ ] 키 있으면 VWorld `midnight` XYZ(`https://api.vworld.kr/req/wmts/1.0.0/{key}/midnight/{z}/{y}/{x}.png`), 없으면 OSM. 타일 오류가 이어지면 지도를 숨기고 어두운 배경만
- [ ] 상호작용 전부 끔(`interactions: []`, `controls: []`), 천천히 한국 주요 도시를 따라 이동(`view.animate`), `prefers-reduced-motion`이면 정지
- [ ] 확인: 키 있음/없음 두 번 빌드해 브라우저로 확인, 휠 스크롤이 페이지를 내리는지

### Task 3: 오시는 길 지도

**Files:** Create `homepage/src/locationMap.ts`

**Interfaces:**
- Consumes: `SITE.office`, `#location-map`
- Produces: `mountLocationMap(el: HTMLElement, key: string | undefined, at: [number, number]): void`

- [ ] VWorld `Base`(없으면 OSM) + 회사 위치 표식, 확대·축소 단추만, 휠 확대는 Ctrl 누를 때만
- [ ] 카카오맵 길찾기 링크(주소 검색 URL) 단추
- [ ] 확인: 표식이 광주CGI센터 위치에 찍히는지

### Task 4: 도커로 올릴 준비

**Files:** Create `homepage/Dockerfile`, `homepage/nginx.conf`, `.github/workflows/deploy-homepage.yml`; Modify `docker-compose.yml`, `.claude/rules/deploy.md`, `CLAUDE.md`

- [ ] Dockerfile: `node:18` 빌드 단계(`ARG VITE_VWORLD_API_KEY`) → `nginx:alpine`에 `dist/` 복사, gzip·캐시(해시 붙은 파일 1년, index.html no-cache)
- [ ] compose `homepage` 서비스: `build.context: /gtp/GTProject/homepage`, `args: VITE_VWORLD_API_KEY: ${VWORLD_API_KEY}`, `ports: "49180:80"`, `restart: always`
- [ ] 워크플로: `homepage/**` 바뀌면 CI `npm ci && npm run build` → 서버 `flock` git pull → `docker compose build homepage && up -d --no-deps homepage`
- [ ] deploy.md에 전환 방법(gtp-nginx `sisnet.kr` proxy_pass 8081 → 49180, 되돌리기 8081)과 VWorld 키 도메인 등록 안내
- [ ] 확인: 워크플로 YAML 파싱·스크립트 `bash -n`, (docker가 있으면) 로컬 이미지 빌드
