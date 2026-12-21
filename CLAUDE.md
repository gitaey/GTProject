# GTProject

14년차 OpenLayers 지도 개발자의 **포트폴리오 겸 실사용** 모노레포.
여기서 만든 지도 기능을 다른(공공기관) 프로젝트로 그대로 가져가 쓰는 것이 최우선 목표다.

| 폴더 | 내용 |
|---|---|
| `frontend/` | Next.js 15.5 · React 19 · TypeScript 5 · Tailwind v4 · OpenLayers 9 · Zustand 4. 지도는 이식용 패키지 `frontend/packages/gis-map/`(React 무관 엔진 + React 위젯 + UMD 번들) |
| `backend/` | Spring Boot 3.4.5 · Java 17 · Maven — 관리자/지도/블로그/나만의지도/바람길 API (8080) |
| `bot/` | Spring Boot 3.4.5 별도 서비스 "기빵봇" — 카카오봇·디스코드·로스트아크·구글시트 (8081). backend와 **같은 DB**를 쓴다 |
| `homepage/` | 회사 홈페이지 sisnet.kr — Vite + TypeScript 정적 사이트(React 없음) + OpenLayers, `nginx:alpine` 컨테이너. 글은 `src/content.ts` 한 곳 |

DB는 PostgreSQL 16 + PostGIS(Docker). 지오메트리는 hibernate-spatial 없이 GeoJSON TEXT로 저장한다.

상세 규칙은 `.claude/rules/`에 있고, 해당 경로의 파일을 다룰 때 자동으로 로드된다
(`frontend.md`, `map.md`, `backend.md`, `bot.md`, `deploy.md`, `explain-simply.md`).

---

## 절대 원칙

1. **지도 모듈 이식성** — 지도는 `frontend/packages/gis-map/` 폴더 하나다: `core`(React 무관 엔진) · `react` · `ui` · `adapters` · `styles`.
   안에서는 상대 경로로만 import하고(`ui → react → core`, `adapters → core`), 앱 코드·`process.env`·모듈 전역 상태·Tailwind·호스트 경로를 쓰지 않는다.
   인증·주소·키·권한은 `GisMapHost`로, 데이터는 `GisMapSources`(어댑터)로 주입받는다. GTProject 연결부는 `app/map/page.tsx`·`app/map/_gtp/`·`app/demo/`(공개 데모)뿐이다.
   쓰는 법은 세 가지 — React `MapShell`, 비-React UMD `GisMap.create`, 기존 ol 지도에 `GisMap.attach`(attachGisMap).
   다른 원칙과 충돌하면 이것이 우선한다. 상세: `.claude/rules/map.md`
2. **도메인 독립** — 새 백엔드 도메인은 다른 도메인의 엔티티/리포지토리를 import하지 않는다.
   사용자·역할은 `userId`/`roleCode` 문자열로만 다룬다 (`domain/mymap`이 기준 예시).
3. **비밀값 금지** — 이 저장소는 **public**이다. 비밀번호·API 키·토큰을 코드, 문서, 커밋 메시지,
   yml 기본값에 쓰지 않는다. 환경 변수 이름만 적는다.
4. **커밋/푸시는 요청할 때만** — 사용자가 명시적으로 요청할 때만 `git commit`/`git push`한다.
   커밋 메시지는 한글, `추가|수정|삭제|리팩토링: 설명` 형식.
5. **검증 후 완료 선언** — 프론트는 `npx tsc --noEmit`, 백엔드는 `./mvnw compile`을 통과해야 하고,
   화면이 바뀌면 브라우저에서 직접 확인한다. 확인하지 못한 것은 못 했다고 말한다.

---

## 명령어

```bash
# frontend/
npm run dev          # 개발 서버 (3000, Turbopack)
npm run build
npx tsc --noEmit     # 타입 검사 — npm run lint는 eslint-plugin-next 설치 문제로 현재 동작하지 않음
npx tsc -p packages/gis-map --noEmit   # 지도 패키지 단독 타입 검사
npm run build:gis-umd       # 지도 UMD 번들 (a) 일반 + (b) attach → packages/gis-map/dist/ (gitignore, CI 안 돌림)
npm run dev:gis-standalone  # 지도 패키지 단독 개발 서버 5199 (Tailwind 없는 환경 확인)
npm run build:gis-demo      # 정적 예제 폴더 조립 → packages/gis-map/dist/gis-demo/ (`-- --copy-to public/demo/umd`면 웹 /demo/umd 사본; npm run build의 prebuild가 자동 실행)

# backend/  (bot/도 동일)
./mvnw spring-boot:run
./mvnw compile
./mvnw test          # 테스트 코드는 아직 없음
```

로컬에서 GeoTIFF 기능을 쓰려면 백엔드 실행 전에 `./titiler-local.sh`로 titiler 컨테이너를 띄운다.

지도 이식성 감사(저장소 루트, 지도 파일을 고치면 매번): `bash .claude/skills/map-module-export/scripts/audit-portability.sh` (15항목, `--report`면 백엔드 이식 비용 추가)

---

## 환경 변수 (이름만)

- frontend `.env.local`: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_VWORLD_API_KEY`, `NEXT_PUBLIC_GEOSERVER_URL`(지도 화면 GeoServer 범례 이미지 주소 — GeoServer 관리 도구와 무관)
- backend: `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`,
  `KMA_API_KEY`, `LOSTARK_API_KEY`,
  `GOOGLE_CREDENTIALS_JSON`, `GEOTIFF_UPLOAD_DIR`, `MYMAP_UPLOAD_DIR`, `TITILER_URL`, `TITILER_CONTAINER_NAME`
- bot: `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `GOOGLE_CREDENTIALS_JSON`, `DISCORD_BOT_TOKEN`, `LOSTARK_API_KEY`

로컬 값은 gitignore된 `application-local.yml` / `.env.local`에 둔다.
(GeoServer 관리 도구의 접속 주소·계정은 환경 변수가 아니라 `GeoServer > 접속 설정` 화면에서 사용자가 입력한다.)

---

## 하네스

**목표:** 설계 → 백엔드/프론트/지도 구현 → QA를 에이전트 팀으로 끝까지 진행하고,
아키텍처·보안·성능·스타일을 병렬 감사해 하나의 리포트로 만든다.

**트리거:**
- 여러 계층(API+화면)에 걸친 새 기능 개발 → `fullstack-pipeline` 스킬
- 종합 코드 리뷰/감사 요청 → `code-review-team` 스킬
- 지도 모듈을 다른 프로젝트로 옮기거나 이식성을 점검 → `map-module-export` 스킬
- 단순 질문, 한두 파일 수정, 버그 하나 고치기는 스킬 없이 직접 처리한다

**변경 이력:**
| 날짜 | 변경 내용 | 대상 | 사유 |
|------|----------|------|------|
| 2026-09-23 | 전면 재구축 — 기존 CLAUDE.md/rules/에이전트 14개/스킬 3개 삭제 후 코드 분석 기반으로 재작성. 에이전트 10개(역할별), 스킬 3개, 경로별 rules 6개 | 전체 | 기존 문서가 실제 코드와 불일치(버전·도메인 구성·보안 설정), 기존 오케스트레이터가 이 환경에 없는 TeamCreate에 의존 |
| 2026-09-23 | 지도 모듈 외부 의존 전부 제거 — authStore/menuStore, API/VWorld/GeoServer 주소·키, `/proxy` 경로를 `MapHostContext`·`mapAuthBridge` 주입으로 교체, `types/layer.ts`·`lib/windColorScale.ts`를 지도 모듈 안으로 이동 | frontend 지도 모듈, `app/map/page.tsx` | 지도 기능 재사용성(절대 원칙 1) |
| 2026-10-02 | 지도 모듈 전면 재개편 — 옛 세 폴더를 `frontend/packages/gis-map`(core/react/ui/adapters/styles)으로 재구성, `GisMapHost`·`GisMapSources` 주입, 지도 인스턴스별 상태(한 화면 지도 2개), Tailwind 제거(gm- CSS), UMD (a)·attach (b) 번들과 ol 7.1~10.x 호환 표, 백엔드 `map` User FK 제거·`global/gis`(GisErrorCode·GisUserContext)·이식 문서(references), 감사 스크립트 최종판(15항목) | frontend 지도 모듈 전면, `app/map`, 지도 백엔드 도메인, rules/skills/agents | 지도 재사용성 — JSP·전자정부·기존 ol 지도 부착 지원 |
| 2026-10-14 | 에이전트 모델 조정 — planner·qa·security-reviewer·region-code-manager는 opus, backend-dev·frontend-dev·map-dev·arch/perf/style-reviewer는 sonnet(토큰 절감). 바람지도 탭 작업을 `fullstack-pipeline`(planner→map-dev→qa 3회→메인 브라우저 확인)으로 수행 | `.claude/agents/*`, 바람길 도메인·지도 패키지 | 하네스 토큰 사용량이 커서 구현 계열을 sonnet으로 내림 |
| 2026-10-22 | 토큰 절약 규칙 — 구현 에이전트: 변이 시험 핵심 30개 안팎·수정 루프는 바뀐 곳만·퍼즈는 1회·도구 호출 약 100회, qa: 바뀐 파일 범위 표본 확인, 파이프라인: QA는 단계 끝에 한 번·수정 루프 기본 1회·작은 변경은 직접·새 단계는 새 에이전트 | `.claude/agents/map-dev.md`, `qa.md`, `skills/fullstack-pipeline/SKILL.md` | 구현 에이전트가 전체 토큰의 약 70%(변이 시험·긴 도구 호출·이어 쓰기로 맥락 증가)를 써서 주간 한도에 걸림 |
| 2026-11-03 | 공개 데모 `/demo`(로그인 없이 열림, noindex) 추가, `/proxy/**` 로그인 필수화, `npm run build`에 `prebuild`(정적 예제 조립) 추가 | `frontend/src/middleware.ts`, `app/demo`, `app/proxy`, `package.json` | 이식 데모 공개, 익명이 VWorld 키 한도를 쓰는 것 차단 |
| 2026-11-06 | GeoServer 관리 도구를 범용으로 — 접속 설정 화면에서 주소·계정 입력, 서버 메모리 번호표(`X-GeoServer-Connection`), `/api/geoserver/**` SUPER_ADMIN·MAP_ADMIN 제한, 공개 SLD 엔드포인트·GeoServer 환경 변수 4종 삭제 | `backend/domain/geoserver`, `app/admin/geoserver`, `application.yml` | 아무 GeoServer에나 붙여 쓰는 도구, yml 비밀 기본값 제거 |
| 2026-11-06 | GeoServer 레이어 그룹 화면 추가 — 발행된 레이어를 여러 개 골라 한 번에 그룹 생성·목록·수정·삭제(`GeoServer > 레이어 그룹`, API 10개) | `backend/domain/geoserver`, `app/admin/geoserver/layergroups` | GeoServer 웹 화면은 그룹에 레이어를 하나씩 추가해야 해서 불편 |
| 2026-11-09 | 기타 패널 개편 + PNU 엑셀 → 지번·도로명주소 찾기 — 백엔드 `POST /api/mymap/ref/pnu-addresses`(PNU 500개씩, 동시 3건·429, 지번 색인 없으면 `roadAvailable:false`), 프런트는 `_gtp/etc` 도구 카드 구조 | `backend/domain/mymap`, `global/gis/GisErrorCode`, `app/map/_gtp/etc` | 사용자가 PNU 엑셀로 주소를 바로 받고 싶어 하고, 기타 패널에 기능이 계속 붙을 예정 |
| 2026-11-09 | 지도 설정 패널 1단계 백엔드 — `GET /api/mymap/ref/status`(건물DB·지적도 적재 기준 정보, 읽기 전용), `GET·PUT·DELETE /api/mymap/start-view`(계정에 시작 화면 저장, JPA 엔티티 없이 JdbcTemplate + 사용자가 실행할 `backend/scripts/mymap/ddl-start-view.sql`), `GisErrorCode` 3개 | `backend/domain/mymap`, `global/gis/GisErrorCode`, `gis-map` 설정 패널 | 지도 설정 패널(시작 화면 저장·데이터 기준 정보·다크 모드). 로컬 DB가 운영 DB라 표는 SQL로만 만듦 |
| 2026-11-11 | 나만의지도 업로드 창 개편 — 종류 카드·단계 없이 한 화면: 창 어디든 끌어 놓기(폴더는 읽지 않고 안내만)·눌러서 고르기, 확장자·머리 바이트로 엑셀/SHP 자동 판별(순수 함수 `uploadFiles`·`uploadModel`), 엑셀은 추천이 맞으면 놓기→만들기·아니면 같은 화면에서 열 고르기, SHP는 빠진 .dbf 짚기·더 놓으면 합치기·한 벌만 전송, 예외 문구(.xls·.csv·.zip·0바이트·암호·용량·섞임), "엑셀로만 받기"는 주소 방법의 보조 길, 변환 결과 창도 바깥 클릭으로 안 닫힘, 패널에 파일 끌어 놓으면 창이 채워져 열림, `uploadShp`가 응답 id 반환(SHP도 id로 방금 올린 레이어). 백엔드 변경 없음 | `frontend/packages/gis-map` `ui/mymap`·`ui/panels/MyMapPanel`·`adapters/rest/myMap`·`styles`, `.claude/rules/map.md` | 종류부터 고르는 3단계가 불편하고, 끌어다 놓기가 없어 놓으면 브라우저가 파일을 열고 페이지를 떠남 |
| 2026-11-10 | 레이어 목록 플로팅 패널 — 왼쪽 네비의 레이어 메뉴를 지도 오른쪽 위 "레이어 목록" 단추 + 오른쪽 끝에 붙은 전체 높이 드로어로 대체(`MapShell layerFloat`, 기본 꺼짐, 열리면 드로어가 도구 모음·도구 패널을 덮어 숨김(밀지 않음), 열림은 페이지 이동 사이에만 기억). /map만 적용, 공개 데모·dual은 그대로 | `gis-map` ui/layer·shell·toolbar, `app/map/_gtp` | 지도를 본 사용자들이 나만의지도·TIFF를 쓰는 중에도 레이어를 켜고 끄고 싶어 함 |
| 2026-11-23 | 시작 화면에 켜 둔 레이어도 저장·복원 — 칸마다 레이어 목록 체크·투명도·나만의지도·TIFF **id만**(`GisMapViewState.layers`, 선택 필드라 옛 저장값 호환·서버·DB 변경 없음), 열 때 트리·목록이 도착하면 자동 켬(지워졌거나 공유 끊긴 것은 건너뛰고 카드에 개수 안내), 카드에 "켜 둔 레이어도 함께 저장" 체크·칸별 레이어 요약 줄. 설정 카드 두 칸 단추 글자 줄바꿈 수정 | `gis-map` core/startView·core/layers·react/split·ui/settings·styles, `.claude/rules/map.md` | 사용자가 시작 화면에 레이어까지 저장하고 싶어 함, 좁은 패널에서 "시작 화면으로" 글자가 꺾임 |
| 2026-11-11 | 나만의지도 패널 목록 개편 — 탭(내 레이어/공유받은), 행 재설계(상태 줄·색 견본·32px 누르는 영역·단위 개수), 목록에서 실패 개수·사유 제거("등록하지 못했습니다"/"지도에 표시할 위치가 없습니다"만), 처음 등록 때 업로드 결과 창 한 번 자동(엔진 `vector.freshUploads`), 빈 화면·한도 안내·검색(8개 이상), ⋯ 메뉴 `업로드 결과 보기`(공유는 머리줄 [공유]로만, 공유 창 역할 체크는 하위 세부권한을 함께 선택), 샘플 받기 공용화 | `gis-map` ui/panels·ui/mymap·styles·core/overlays | 사용자가 목록이 불편하고 "실패 개수"가 이상하다고 요청 |
| 2026-11-24 | 나만의지도 속성 테이블을 떠 있는 창으로 — 머리줄을 끌어 옮길 수 있고(화면 안으로 제한·창 크기 변경 시 되돌림), 행을 눌러 지도로 이동해도 창이 접히지 않음(뒷배경 없이 클릭 통과, Esc는 창 안 포커스일 때만, 접기 단추는 머리줄에 따로) | `gis-map` ui/mymap/MyMapTableDialog·styles | 행을 누르면 창이 자동으로 접혀 표를 보며 지도를 확인하기 어려움 |
| 2026-11-24 | 나만의지도 내보내기에 Shapefile(zip) 추가 — 백엔드 `format=shp`(`ShpZipWriter`: 점·여러점·선·면을 종류별 파일로, CP949+.cpg, 열 이름 10바이트로 줄이고 대응표 동봉, 4개 좌표계 .prj 직접 작성, 임시 폴더에 쌓아 zip), 프론트 형식 카드 3개(서버 없는 데모는 shp 안내 오류). DB·엔티티 변경 없음 | `backend/domain/mymap`·`global/gis/GisErrorCode`, `gis-map` ui/mymap·adapters·core/types | geojson 말고 shp로도 받고 싶다는 요청 |
| 2026-11-24 | 배경지도 레이어(일반·위성·하이브리드)를 각자 체크박스대로 켜고 끔 — `isRendered`가 모드 덮어쓰기 대신 자기 체크를 따름(옛날엔 위성·하이브리드를 같이 켜야만 보였음), 모드 단추를 누르면 체크를 맞추는 `setBasemapMode`는 그대로, 트리 도착 때 모드에 맞춰 체크를 한 번 정렬해 첫 화면(일반만) 유지, 상단 일반·위성·없음 표시는 체크에서 거꾸로 정함(위성·하이브리드 하나만 켜도 위성, 섞이면 없음), 그룹 토글도 표시 갱신 | `gis-map` core/layers/basemap·LayerTreeController | 위성·하이브리드를 따로 켜고 끌 수 없고 둘을 같이 켜야 보임 |
| 2026-12-15 | 한글(.hwpx) 보고서 내려받기 — 공용 `POST /api/report/hwpx`(`domain/report`, hwpxlib 1.0.9: 소제목·문단·글머리표·표(쪽 넘김·머리줄 반복)·안내·그림 조각, 서식은 서버 고정, 그림은 PNG·JPEG 3MB·합계 20MB·30장), 프론트 `lib/hwpxReport`(조각 목록→내려받기)·`lib/reportCharts`(canvas 차트→PNG, 운영 컨테이너에 한글 글꼴이 없어 브라우저가 그림). 접속 로그 기간 보고서(`GET /api/access-log/summary`, 차트 4개). 접속 로그 화면 총 건수·페이지 넘기기(VIA_DTO `page`) 수정, 접속 로그 조회 API를 SUPER_ADMIN·ADMIN·MAP_ADMIN으로 제한(기록 POST는 로그인 누구나) | `backend/domain/report`·`domain/log`·`SecurityConfig`·`ErrorCode`·`pom.xml`, `frontend/src/lib`, `app/admin/access-log`, `.claude/rules/backend.md` | 보고할 내용을 한글 파일로 받고 싶다는 요청(차트 포함), 접속 로그를 로그인한 누구나 볼 수 있던 문제 |
| 2026-12-15 | 프론트 서버 배포를 준비 폴더 빌드 → 성공 때만 바꿔 끼우기로 변경(`/gtp/frontend-stage`→`frontend-release`, 직전 판 `frontend-prev`, `.env.local`은 읽기 전용 덧씌우기), 세 배포의 서버 `git pull`을 `flock`으로 차례 지킴. 운영에서 접속 기록이 안 남던 문제 수정(`useAccessLog`가 상대 경로 `/api`→백엔드 주소). 대시보드 보고서 단추 삭제 | `.github/workflows/*`, `.claude/rules/deploy.md`, `frontend/src/hooks/useAccessLog.ts`, `app/_dashboard` | 서버 빌드 실패 때 로그인 화면이 깨지는 장애 3회(11-23·11-24·12-15), 운영 접속 기록 500 |
| 2026-12-17 | 회사 홈페이지 sisnet.kr 새로 만들기 — `homepage/`(Vite+TS 정적 사이트, A안), `gtp-homepage` 컨테이너(49180, `deploy-homepage.yml`이 compose 없이 docker build/run), 전환은 gtp-nginx `proxy_pass` 8081→49180(사용자) | `homepage/`, `.github/workflows/deploy-homepage.yml`, `.claude/rules/deploy.md` | 옛 Tomcat 홈페이지를 새 디자인으로 바꾸고 반응을 보려 함 |
| 2026-12-18 | 회사 홈페이지를 B안(3차원 디지털 트윈 — 짙은 남색, 첫 화면에 3차원으로 눕힌 광주 위성지도 판)으로 교체, A안·시안 바꾸기 삭제(`src/home/`), 넓은 화면 빈 곳 정리(구역 머리줄·사업분야 다섯 칸 띠·큰 연도 숫자·가로 연표) | `homepage/src` | 사내 피드백(개인 포트폴리오 같다·규모가 작아 보인다)과 사용자 선택 |
