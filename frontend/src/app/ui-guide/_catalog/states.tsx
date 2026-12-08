import type { CSSProperties } from 'react'
import { Ban, Check, Clock, File, FileUp, Loader2, Lock, Minus, RotateCw, Search, SearchX, Send, Trash2, TriangleAlert, Upload, Wifi, WifiOff, X } from 'lucide-react'
import type { GuideEntry } from '../types'

/* ── 미리보기 조각 ── */

type CursorMode = 'hover' | 'click' | 'hold'

interface CursorProps {
    /** 시작 위치 (화면 밖에서 들어온다) */
    from: [number, number]
    /** 목표 위치 */
    to: [number, number]
    mode?: CursorMode
}

/** 마우스 커서. 4초 한 바퀴 */
function Cursor({ from, to, mode = 'hover' }: CursorProps) {
    const style = {
        '--x0': `${from[0]}px`,
        '--y0': `${from[1]}px`,
        '--x1': `${to[0]}px`,
        '--y1': `${to[1]}px`,
    } as CSSProperties
    const cls = mode === 'hover' ? '' : ` ${mode}`
    return <span className={`ug-cursor ug-st-cur${cls}`} style={style} />
}

interface LinesProps {
    /** 줄마다 너비(%) */
    widths: number[]
}

/** 글처럼 보이는 회색 줄들 */
function Lines({ widths }: LinesProps) {
    return (
        <>
            {widths.map((w, i) => (
                <div key={i} className="ug-line" style={{ width: `${w}%` }} />
            ))}
        </>
    )
}

/* ── 용어 목록 ── */

export const STATE_ENTRIES: GuideEntry[] = [
    /* ───── 요소 상태 ───── */
    {
        id: 'state-hover',
        group: '요소 상태',
        name: '호버 상태',
        en: 'Hover state',
        aka: [':hover', '마우스 오버', 'Mouse over', '롤오버', 'Rollover'],
        summary:
            '마우스 화살표를 단추 위에 올렸을 때 색이 조금 진해지거나 살짝 뜨는 모습이에요. "이거 눌러도 돼요!" 하고 미리 알려 주는 신호예요.',
        when: '단추, 링크, 카드, 목록 줄처럼 누를 수 있는 모든 것. 누를 수 없는 것에는 주지 않아요.',
        tip: '휴대폰에는 마우스가 없어서 호버가 없어요. 호버로만 정보를 보여 주지 마세요. 꼭 필요한 건 누르는 것으로도 볼 수 있어야 해요.',
        code: `.btn { background: royalblue; transition: filter .15s, transform .15s; }

@media (hover: hover) { /* 마우스가 있는 기기에서만 */
  .btn:hover {
    filter: brightness(0.88);
    transform: translateY(-1px);
  }
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-center">
                    <span className="ug-st-btn ug-st-hov">구독하기</span>
                    <span className="ug-st-tag ug-st-hov-tag">마우스를 올렸어요</span>
                </div>
                <Cursor from={[120, 108]} to={[84, 54]} />
            </div>
        ),
    },
    {
        id: 'state-pressed',
        group: '요소 상태',
        name: '눌림 상태',
        en: 'Pressed / Active state',
        aka: [':active', 'Active', 'Pressed', 'Mouse down', '클릭 중'],
        summary:
            '단추를 꾹 누르고 있는 동안의 모습이에요. 단추가 쑥 들어가고 그림자가 줄어서, 진짜 버튼을 누른 것 같은 느낌을 줘요.',
        when: '모든 단추. 누른 순간 바로 모습이 바뀌어야 "눌렸구나" 하고 믿을 수 있어요.',
        tip: '모양이 바뀌는 시간은 0.1초 안쪽이 좋아요. 느리면 눌렀는데 반응이 없다고 느껴요. 순서는 기본 → 호버 → 눌림 → (포커스)예요.',
        code: `.btn { box-shadow: 0 3px 0 rgba(0, 0, 0, .28); }

.btn:active {
  transform: translateY(3px) scale(.96); /* 쑥 들어감 */
  box-shadow: none;
  filter: brightness(.8);
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-center">
                    <span className="ug-st-btn ug-st-press">결제하기</span>
                </div>
                <Cursor from={[120, 108]} to={[84, 62]} mode="hold" />
            </div>
        ),
    },
    {
        id: 'state-focus-ring',
        group: '요소 상태',
        name: '포커스 링',
        en: 'Focus ring',
        aka: [':focus-visible', 'Focus state', '포커스 표시', '키보드 포커스', 'Outline'],
        summary:
            '키보드 Tab 으로 칸을 옮길 때, "지금 여기 있어요!" 하고 둘레에 나타나는 굵은 테두리예요. 마우스 없이 쓰는 사람의 화살표 역할이에요.',
        when: '입력 칸·단추·링크처럼 키보드로 닿을 수 있는 모든 것. 접근성(누구나 쓸 수 있게 하는 것)의 가장 기본이에요.',
        tip: 'outline: none 으로 없애면 키보드 사용자는 길을 잃어요. 꼭 없애야 한다면 다른 눈에 띄는 모양으로 바꿔 주세요. :focus-visible 은 키보드일 때만 보여 줘서 마우스 클릭에는 안 나와요.',
        code: `input:focus-visible,
button:focus-visible {
  outline: 2px solid royalblue;
  outline-offset: 2px; /* 테두리에서 살짝 띄우기 */
}

/* 절대 이렇게 하지 마세요 */
/* *:focus { outline: none; } */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-fields">
                    <div className="ug-st-fld">이름</div>
                    <div className="ug-st-fld">이메일</div>
                    <div className="ug-st-fld">전화번호</div>
                </div>
                <span className="ug-st-ring" />
                <span className="ug-st-key ug-st-tab">Tab</span>
            </div>
        ),
    },
    {
        id: 'state-disabled',
        group: '요소 상태',
        name: '비활성 상태',
        en: 'Disabled state',
        aka: [':disabled', 'Disabled', '사용 불가', '그레이 아웃', 'Greyed out', 'aria-disabled'],
        summary:
            '지금은 쓸 수 없어서 회색으로 흐려진 단추예요. 눌러도 아무 일이 없고, 마우스에는 금지 표시 모양이 나와요.',
        when: '필수 칸을 다 채우기 전의 "제출" 단추, 권한이 없는 기능, 이미 끝난 일.',
        tip: 'disabled 단추는 Tab 으로도 닿지 않고 왜 못 누르는지 알려 주지 못해요. 이유를 글로 적어 주거나, 눌렀을 때 설명하는 aria-disabled="true" 방식도 있어요.',
        code: `<button disabled>보내기</button>

button:disabled {
  background: #e5e7eb;
  color: #9ca3af;
  cursor: not-allowed;
}

/* 이유를 알려 주고 싶을 때 */
<button aria-disabled="true" aria-describedby="why">보내기</button>
<p id="why">약관에 동의해야 해요</p>`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-center">
                    <div className="ug-st-dis-row">
                        <span className="ug-st-btn" style={{ padding: '0 14px' }}>
                            저장
                        </span>
                        <span className="ug-st-btn dis">보내기</span>
                    </div>
                    <span className="ug-st-tag">약관에 동의해야 눌러져요</span>
                </div>
                <span className="ug-st-ban">
                    <Ban size={12} />
                </span>
                <Cursor from={[120, 108]} to={[104, 60]} />
            </div>
        ),
    },
    {
        id: 'state-selected',
        group: '요소 상태',
        name: '선택됨 상태',
        en: 'Selected state',
        aka: ['Selected', 'aria-selected', 'Checked', 'Current', '선택된 항목', '활성(active) 항목'],
        summary:
            '여러 개 중에서 내가 고른 것에 색 테두리와 체크 표시가 붙은 모습이에요. 호버(올려 봄)와 달리 눌러서 "정해진" 상태예요.',
        when: '배송 방법, 요금제, 카드 고르기처럼 보기가 몇 개 놓이고 그중 고르게 할 때.',
        tip: '색만으로 구분하면 색을 잘 못 보는 사람이 놓쳐요. 체크 아이콘이나 굵은 테두리처럼 색 말고도 다른 단서를 함께 주세요.',
        code: `<button role="radio" aria-checked="true" class="opt">빠른 배송</button>

.opt { border: 1.5px solid #cbd5e1; }
.opt[aria-checked='true'] {
  border-color: royalblue;
  background: #eff6ff;
}
/* 목록 메뉴라면 aria-selected, 지금 보는 페이지라면 aria-current */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-opts">
                    <div className="ug-st-opt s1">
                        무료 배송
                        <Check size={11} />
                    </div>
                    <div className="ug-st-opt s2">
                        빠른 배송
                        <Check size={11} />
                    </div>
                    <div className="ug-st-opt">새벽 배송</div>
                </div>
                <Cursor from={[130, 112]} to={[96, 50]} mode="click" />
            </div>
        ),
    },

    /* ───── 결과 알리기 ───── */
    {
        id: 'state-inline-validation',
        group: '결과 알리기',
        name: '인라인 검증',
        en: 'Inline validation',
        aka: ['실시간 검증', 'Live validation', '입력 검증', 'Field validation', '에러 상태(Error state)'],
        summary:
            '칸에 글자를 치자마자 바로 그 자리에서 "틀렸어요(빨강 ✕)" 또는 "좋아요(초록 ✓)"를 알려 주는 것이에요. 다 쓰고 제출한 뒤에야 알려 주는 것보다 훨씬 친절해요.',
        when: '이메일, 비밀번호, 아이디 중복 확인처럼 형식이나 규칙이 있는 입력 칸.',
        tip: '아직 치는 중인데 바로 빨간색을 보여 주면 불쾌해요. 칸을 벗어날 때(blur) 보여 주거나 조금 기다린 뒤 알려 주세요. 색 말고도 아이콘과 글로 이유를 적어요.',
        code: `<input id="email" aria-invalid="true" aria-describedby="msg" />
<p id="msg" role="alert">@ 가 빠졌어요</p>

input[aria-invalid='true'] { border-color: #ef4444; }
input:valid { border-color: #22c55e; }

input.onblur = () => {
  const ok = /^\\S+@\\S+\\.\\S+$/.test(input.value)
  input.setAttribute('aria-invalid', String(!ok))
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-vwrap">
                    <div className="ug-st-lab">이메일</div>
                    <div className="ug-st-input">
                        <span className="ug-st-v ug-st-v-a">이메일을 적어 주세요</span>
                        <span className="ug-st-v ug-st-v-b">abc</span>
                        <span className="ug-st-v">abc@mail.com</span>
                        <span className="ug-st-ico x">
                            <X size={12} />
                        </span>
                        <span className="ug-st-ico ok">
                            <Check size={12} />
                        </span>
                    </div>
                    <div className="ug-st-msgs">
                        <span className="ug-st-msg bad">@ 가 빠졌어요</span>
                        <span className="ug-st-msg good">좋아요!</span>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'state-success-check',
        group: '결과 알리기',
        name: '성공 체크 애니메이션',
        en: 'Success checkmark',
        aka: ['Success state', '완료 체크', 'Animated checkmark', 'Confirmation animation', '성공 상태'],
        summary:
            '결제나 저장이 잘 끝났을 때 동그라미와 체크 표시가 슥슥 그려지는 움직임이에요. "잘 됐어요!" 하는 작은 칭찬 도장이에요.',
        when: '결제 완료, 가입 완료, 전송 완료처럼 사용자가 마음 졸이며 기다린 일이 끝났을 때.',
        tip: '1초 안쪽으로 짧게. 이 움직임 뒤에는 꼭 "다음에 할 일" 단추(주문 내역 보기 등)를 두세요. 화면 읽기 도구를 위해 role="status" 글도 함께 적어 주세요.',
        code: `<svg viewBox="0 0 56 56">
  <circle cx="28" cy="28" r="24" pathLength="1" />
  <path d="M17 29l8 8 14-16" pathLength="1" />
</svg>

circle, path {
  fill: none; stroke: #22c55e; stroke-width: 3;
  stroke-dasharray: 1; /* 선 전체를 한 칸으로 */
  animation: draw .6s ease-out forwards;
}
@keyframes draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-center">
                    <div className="ug-st-okwrap">
                        <svg viewBox="0 0 56 56" width="56" height="56">
                            <circle className="ug-st-ok-c" cx="28" cy="28" r="24" pathLength={1} />
                            <path className="ug-st-ok-p" d="M17 29l8 8 14-16" pathLength={1} />
                        </svg>
                    </div>
                    <span className="ug-st-ok-txt">결제가 끝났어요</span>
                </div>
            </div>
        ),
    },
    {
        id: 'state-warning-banner',
        group: '결과 알리기',
        name: '경고 배너',
        en: 'Warning banner',
        aka: ['Alert banner', 'Notice bar', 'Inline alert', '알림 띠', 'Callout', '공지 배너'],
        summary:
            '화면 위쪽에 노란 띠로 내려와 "저장 안 한 내용이 있어요"처럼 중요한 사실을 계속 보여 주는 안내예요. 토스트(잠깐 떴다 사라짐)와 달리 해결될 때까지 그 자리에 머물러요.',
        when: '저장하지 않음, 점검 예정, 계정 인증 필요처럼 사용자가 알고 있어야 하는 상태가 이어질 때.',
        tip: '색(노랑=주의, 빨강=오류, 파랑=정보, 초록=성공)과 아이콘을 함께 쓰고, 중요하지 않은 건 닫을 수 있게 X 를 달아 주세요.',
        code: `<div role="alert" class="banner warn">
  <svg aria-hidden="true">…</svg>
  저장하지 않은 내용이 있어요
  <button>저장</button>
  <button aria-label="닫기">×</button>
</div>

.warn { background: #fef3c7; border-left: 4px solid #f59e0b; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-col">
                    <div className="ug-st-ban-bar">
                        <TriangleAlert size={10} />
                        저장하지 않은 내용이 있어요
                        <b>저장</b>
                    </div>
                    <div className="ug-st-pad">
                        <div className="ug-title">내 글 수정</div>
                        <div className="ug-block ug-bg-blue" style={{ height: 30 }} />
                        <Lines widths={[90, 70, 80, 50]} />
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'state-confirm-dialog',
        group: '결과 알리기',
        name: '확인 대화상자',
        en: 'Confirmation dialog',
        aka: ['Confirm dialog', 'Are you sure?', '확인 팝업', 'Destructive confirm', '경고창', 'Alert dialog'],
        summary:
            '지우기처럼 되돌릴 수 없는 일을 누르면 "정말 지울까요?" 하고 한 번 더 물어보는 작은 창이에요. 실수로 눌러도 괜찮게 해 주는 안전장치예요.',
        when: '삭제, 탈퇴, 덮어쓰기처럼 한 번 하면 되돌리기 어려운 일 앞에서.',
        tip: '너무 자주 물으면 사람들이 읽지 않고 "확인"만 눌러요. 되돌릴 수 있는 일은 묻지 말고 "실행 취소"를 주세요. 위험한 단추는 빨강, 기본 포커스는 안전한 "취소"에 두는 것이 좋아요.',
        code: `<dialog role="alertdialog" aria-labelledby="t" open>
  <h2 id="t">정말 지울까요?</h2>
  <p>지우면 되돌릴 수 없어요.</p>
  <button autofocus>취소</button>
  <button class="danger">지우기</button>
</dialog>

.danger { background: #ef4444; color: #fff; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-pad">
                    <div className="ug-row">
                        <span className="ug-thumb ug-bg-peach" />
                        <span className="ug-row-text">
                            <span className="ug-title">여행 사진</span>
                            <span className="ug-line" />
                        </span>
                        <span className="ug-st-conf-del">
                            <Trash2 size={8} />
                            삭제
                        </span>
                    </div>
                    <div className="ug-row">
                        <span className="ug-thumb ug-bg-blue" />
                        <span className="ug-row-text">
                            <span className="ug-title">가족 모임</span>
                            <span className="ug-line" />
                        </span>
                    </div>
                </div>
                <div className="ug-st-conf-dim" />
                <div className="ug-st-conf-box">
                    <div className="t">정말 지울까요?</div>
                    <div className="s">지우면 되돌릴 수 없어요</div>
                    <div className="ug-st-conf-btns">
                        <span>취소</span>
                        <span className="danger">지우기</span>
                    </div>
                </div>
                <span className="ug-cursor ug-st-conf-cur" />
            </div>
        ),
    },
    {
        id: 'state-error-page',
        group: '결과 알리기',
        name: '404 · 오류 화면',
        en: '404 / Error page',
        aka: ['404 Not Found', 'Error page', '500 서버 오류', '에러 페이지', '페이지를 찾을 수 없음'],
        summary:
            '없는 주소로 들어왔을 때(404) 또는 서버가 고장 났을 때(500) 보여 주는 안내 화면이에요. 길을 잃은 사람에게 "여기가 아니에요, 이쪽으로 가세요" 하고 알려 줘요.',
        when: '주소가 틀렸거나 지워진 페이지, 서버 문제로 화면을 못 그릴 때.',
        tip: '번호(404)만 던지지 말고 무슨 일인지 쉬운 말로 설명하고, 홈으로 가기·검색 같은 "다음 길"을 꼭 달아 주세요. 상태 코드는 404 를 그대로 보내야 검색 엔진이 알아요.',
        code: `/* Next.js: app/not-found.tsx */
export default function NotFound() {
  return (
    <main>
      <h1>404</h1>
      <p>페이지를 찾을 수 없어요</p>
      <a href="/">홈으로 가기</a>
    </main>
  )
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-center">
                    <div className="ug-st-404">
                        <span>4</span>
                        <span>0</span>
                        <span>4</span>
                    </div>
                    <span className="ug-st-404-t">페이지를 찾을 수 없어요</span>
                    <span className="ug-st-btn ug-st-404-b" style={{ height: 20, fontSize: 8 }}>
                        홈으로 가기
                    </span>
                </div>
            </div>
        ),
    },

    /* ───── 기다리기 · 되돌리기 ───── */
    {
        id: 'state-optimistic-ui',
        group: '기다리기 · 되돌리기',
        name: '낙관적 업데이트',
        en: 'Optimistic UI',
        aka: ['Optimistic update', '낙관적 UI', '선반영', 'Instant feedback'],
        summary:
            '서버가 "됐어요"라고 대답하기 전에, 잘 될 거라 믿고 화면에 먼저 보여 주는 방법이에요. 메시지를 보내면 바로 말풍선이 생기고, 나중에 "전송됨"으로 바뀌어요.',
        when: '좋아요, 메시지 보내기, 체크 표시처럼 거의 항상 성공하고 빠르게 느껴져야 하는 일.',
        tip: '실패할 수도 있으니 꼭 되돌리는 길을 만들어요. 실패하면 말풍선을 원래대로 지우거나 "다시 보내기"를 보여 줘요. 돈이 오가는 일에는 쓰지 마세요.',
        code: `async function send(text: string) {
  const temp = { id: 'tmp-' + Date.now(), text, pending: true }
  setMessages((m) => [...m, temp]) // 1) 먼저 보여 주기

  try {
    const saved = await api.send(text)
    setMessages((m) => m.map((x) => (x.id === temp.id ? saved : x))) // 2) 진짜로 교체
  } catch {
    setMessages((m) => m.filter((x) => x.id !== temp.id)) // 3) 실패하면 되돌리기
  }
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-chat">
                    <div className="ug-st-bub">
                        <Lines widths={[100, 70]} />
                    </div>
                    <div className="ug-st-bub me">내일 봐요!</div>
                    <div className="ug-st-state">
                        <span className="wait">
                            <Loader2 size={7} className="ug-st-spin" />
                            보내는 중
                        </span>
                        <span className="done">
                            <Check size={8} />
                            전송됨
                        </span>
                    </div>
                </div>
                <div className="ug-st-send">
                    <span className="ug-line" style={{ width: '40%' }} />
                    <i>
                        <Send size={9} />
                    </i>
                </div>
                <Cursor from={[110, 112]} to={[150, 104]} mode="click" />
            </div>
        ),
    },
    {
        id: 'state-undo',
        group: '기다리기 · 되돌리기',
        name: '실행 취소 스낵바',
        en: 'Undo snackbar',
        aka: ['Undo', '되돌리기', 'Snackbar with action', 'Soft delete', '삭제 취소'],
        summary:
            '지우면 확인을 묻는 대신 일단 지우고, 아래에 "삭제했어요 [실행 취소]"를 몇 초 보여 줘요. 마음이 바뀌면 누르기만 하면 되돌아와요.',
        when: '메일 삭제, 목록 항목 삭제처럼 자주 하는 일. 확인 대화상자보다 흐름이 끊기지 않아서 편해요.',
        tip: '보여 주는 시간은 5~10초가 알맞아요. 그 시간 동안은 진짜로 지우지 않고(소프트 삭제) 숨겨만 두었다가, 시간이 지나면 서버에서 지워요.',
        code: `function remove(id: string) {
  const backup = items.find((i) => i.id === id)
  setItems((l) => l.filter((i) => i.id !== id)) // 화면에서만 먼저 숨김

  const timer = setTimeout(() => api.delete(id), 6000) // 6초 뒤 진짜 삭제
  showSnackbar('삭제했어요', {
    action: '실행 취소',
    onClick: () => {
      clearTimeout(timer)
      setItems((l) => [...l, backup])
    },
  })
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-undo-list">
                    <div className="ug-row">
                        <span className="ug-thumb ug-bg-peach" />
                        <span className="ug-row-text">
                            <span className="ug-title">장보기 목록</span>
                            <span className="ug-line" />
                        </span>
                    </div>
                    <div className="ug-row gone">
                        <span className="ug-thumb ug-bg-blue" />
                        <span className="ug-row-text">
                            <span className="ug-title">회의 메모</span>
                            <span className="ug-line" />
                        </span>
                        <Trash2 size={10} />
                    </div>
                    <div className="ug-row">
                        <span className="ug-thumb ug-bg-green" />
                        <span className="ug-row-text">
                            <span className="ug-title">여행 계획</span>
                            <span className="ug-line" />
                        </span>
                    </div>
                </div>
                <div className="ug-st-snack">
                    삭제했어요
                    <b>실행 취소</b>
                </div>
                <span className="ug-cursor ug-st-undo-cur" />
            </div>
        ),
    },
    {
        id: 'state-loading-button',
        group: '기다리기 · 되돌리기',
        name: '버튼 안 로딩',
        en: 'Loading button',
        aka: ['Button loading state', 'Button spinner', 'Submit state', '처리 중 버튼', 'Progress button'],
        summary:
            '단추를 누르면 그 단추 안의 글자가 빙글빙글 도는 표시로 바뀌고, 끝나면 "완료"가 되는 것이에요. 일하는 중이라는 걸 누른 자리에서 바로 알려 줘요.',
        when: '저장, 결제, 보내기처럼 서버 대답을 몇 초 기다리는 단추. 중복으로 두 번 누르는 것도 막아 줘요.',
        tip: '로딩 중에는 단추를 눌러도 아무 일 없게(disabled) 하고, 단추 크기는 그대로 두세요. 크기가 바뀌면 화면이 출렁거려요. aria-busy="true" 를 달면 읽어 주는 도구도 알아요.',
        code: `<button disabled={loading} aria-busy={loading}>
  {loading ? <Spinner /> : '저장'}
  {loading ? ' 저장 중…' : ''}
</button>

async function save() {
  setLoading(true)
  try { await api.save() } finally { setLoading(false) }
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-lb-form">
                    <div className="ug-st-fld">제목</div>
                    <div className="ug-st-fld">내용</div>
                </div>
                <div className="ug-st-lbtn">
                    <span className="ug-st-layer ug-st-l-idle">저장</span>
                    <span className="ug-st-layer ug-st-l-load">
                        <Loader2 size={10} className="ug-st-spin" />
                        저장 중…
                    </span>
                    <span className="ug-st-layer ug-st-l-done">
                        <Check size={10} />
                        저장 완료
                    </span>
                </div>
                <Cursor from={[130, 118]} to={[84, 92]} mode="click" />
            </div>
        ),
    },
    {
        id: 'state-offline',
        group: '기다리기 · 되돌리기',
        name: '오프라인 표시',
        en: 'Offline indicator',
        aka: ['Offline banner', 'Connection status', '네트워크 끊김 안내', 'No connection', '연결 상태'],
        summary:
            '인터넷이 끊기면 화면 위에 "오프라인이에요" 띠를 보여 주고, 다시 연결되면 초록색으로 "연결됐어요"로 바꿔 주는 안내예요.',
        when: '지하철·엘리베이터처럼 인터넷이 자주 끊기는 곳에서 쓰는 앱, 저장·전송이 중요한 화면.',
        tip: '끊긴 동안 한 일은 잠깐 기기에 모아 두었다가 연결되면 보내 주면 더 좋아요. navigator.onLine 은 "연결 신호"만 알려 줘서 진짜 인터넷이 되는지는 보장하지 않아요.',
        code: `const [online, setOnline] = useState(navigator.onLine)

useEffect(() => {
  const on = () => setOnline(true)
  const off = () => setOnline(false)
  window.addEventListener('online', on)
  window.addEventListener('offline', off)
  return () => {
    window.removeEventListener('online', on)
    window.removeEventListener('offline', off)
  }
}, [])

{!online && <div role="status">오프라인이에요</div>}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-col">
                    <div className="ug-st-net">
                        <span className="ug-st-layer ug-st-net-off">
                            <WifiOff size={10} />
                            오프라인이에요
                        </span>
                        <span className="ug-st-layer ug-st-net-on">
                            <Wifi size={10} />
                            다시 연결됐어요
                        </span>
                    </div>
                    <div className="ug-st-pad">
                        <div className="ug-title">받은 쪽지</div>
                        <div className="ug-row">
                            <span className="ug-thumb ug-bg-lavender" />
                            <span className="ug-row-text">
                                <span className="ug-title">모임 안내</span>
                                <span className="ug-line" />
                            </span>
                        </div>
                        <div className="ug-row">
                            <span className="ug-thumb ug-bg-yellow" />
                            <span className="ug-row-text">
                                <span className="ug-title">주문 확인</span>
                                <span className="ug-line" />
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'state-autosave',
        group: '기다리기 · 되돌리기',
        name: '자동 저장 표시',
        en: 'Autosave indicator',
        aka: ['저장됨 표시', 'Saved status', 'Auto-save', 'Draft saved', '임시 저장'],
        summary:
            '글을 고치면 알아서 저장하고, 머리줄 구석에 "저장 중…" → "저장됨 ✓"으로 알려 주는 표시예요. "저장 버튼을 눌러야 하나?" 하는 불안을 없애 줘요.',
        when: '문서 편집기, 메모, 긴 입력 양식처럼 쓰다가 닫아 버리면 날아가면 곤란한 화면.',
        tip: '글자를 칠 때마다 저장하지 말고 치기를 멈춘 뒤 1~2초 뒤에(디바운스) 한 번만 저장해요. 실패하면 "저장하지 못했어요"를 눈에 띄게 알려야 해요.',
        code: `const [status, setStatus] = useState<'saved' | 'saving'>('saved')

useEffect(() => {
  setStatus('saving')
  const t = setTimeout(async () => {
    await api.save(text)
    setStatus('saved')
  }, 1500) // 멈춘 뒤 1.5초
  return () => clearTimeout(t)
}, [text])

<span>{status === 'saving' ? '저장 중…' : '저장됨'}</span>`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-col">
                    <div className="ug-st-doc-head">
                        <span className="ug-title">여행 일기</span>
                        <span className="ug-st-chip">
                            <span className="saved">
                                <Check size={8} />
                                저장됨
                            </span>
                            <span className="saving">
                                <Loader2 size={7} className="ug-st-spin" />
                                저장 중…
                            </span>
                        </span>
                    </div>
                    <div className="ug-st-pad" style={{ paddingTop: 12 }}>
                        <Lines widths={[90, 75, 85]} />
                        <div className="ug-line ug-st-typing" />
                    </div>
                </div>
            </div>
        ),
    },
    /* ───── 요소 상태 (추가) ───── */
    {
        id: 'state-active-current',
        group: '요소 상태',
        name: '현재 위치 표시',
        en: 'Current / Active page state',
        aka: ['aria-current', 'Active link', '현재 페이지', '활성 메뉴', 'Current item'],
        summary:
            '메뉴 가운데 지금 보고 있는 페이지에 해당하는 것만 색이나 굵기로 다르게 보여 주는 상태예요. "지금 여기에 있어요"라는 표시예요.',
        when: '사이드바, 탭, 목차처럼 여러 항목 중 지금 어디인지 알려 줘야 할 때.',
        tip: '선택(selected)은 사용자가 고른 것이고, 현재 위치(current)는 주소가 가리키는 곳이에요. 색만 쓰지 말고 굵기나 막대도 함께 쓰면 색을 구별하기 어려운 사람도 알 수 있어요.',
        code: `<a href="/news" aria-current="page">소식</a>

a[aria-current='page'] {
  color: royalblue;
  font-weight: 700;
  background: #eff6ff;
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-xlist">
                    <span className="ug-st-xhl">
                        <span className="ug-st-xtag">지금 여기</span>
                    </span>
                    <span className="ug-st-xrow c1">홈</span>
                    <span className="ug-st-xrow c2">소식</span>
                    <span className="ug-st-xrow">도움말</span>
                </div>
                <Cursor from={[120, 100]} to={[70, 44]} mode="click" />
            </div>
        ),
    },
    {
        id: 'state-visited-link',
        group: '요소 상태',
        name: '방문한 링크',
        en: 'Visited link',
        aka: [':visited', '본 링크', 'Visited state', '읽은 글 표시'],
        summary:
            '이미 눌러서 가 본 링크의 색을 다르게 보여 주는 상태예요. 보통 파란색이 보라색으로 바뀌어서 "여기는 가 봤어요"를 알려 줘요.',
        when: '검색 결과, 문서 목록, 게시글 목록처럼 같은 링크를 여러 번 훑어보는 곳에서 본 것과 안 본 것을 구별하고 싶을 때.',
        tip: '개인정보 보호 때문에 브라우저가 :visited 에는 색 같은 몇 가지 속성만 허락해요. 크기나 배경은 바꿀 수 없어요.',
        code: `a { color: royalblue; }
a:visited { color: rebeccapurple; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-xres">
                    <div className="ug-st-xlink v">제주 여행 코스 추천</div>
                    <div className="ug-line" style={{ width: '60%' }} />
                    <div className="ug-st-xlink p">부산 맛집 모음</div>
                    <div className="ug-line" style={{ width: '70%' }} />
                    <div className="ug-st-xlink">강릉 카페 지도</div>
                    <div className="ug-line" style={{ width: '50%' }} />
                </div>
                <div className="ug-st-xlegend">
                    <i />본 글
                </div>
                <Cursor from={[120, 20]} to={[60, 52]} mode="click" />
            </div>
        ),
    },
    {
        id: 'state-read-only',
        group: '요소 상태',
        name: '읽기 전용',
        en: 'Read-only state',
        aka: ['readonly', 'Read only', '수정 불가', '잠긴 입력칸'],
        summary:
            '내용은 또렷하게 보이고 복사도 되지만 고칠 수는 없는 입력칸이에요. 흐릿해서 아예 못 쓰는 비활성(disabled)과 달라요.',
        when: '가입일, 주문 번호처럼 보여 주기만 하고 바꾸면 안 되는 값을 폼 안에 함께 둘 때.',
        tip: 'readonly 는 폼 전송에 값이 포함되지만 disabled 는 빠져요. 회색 배경과 자물쇠 아이콘을 쓰면 이유를 알기 쉬워요.',
        code: `<input value="2024-03-02" readonly />

input[readonly] {
  background: #f3f4f6;
  border-style: dashed;
  cursor: default;
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-xfields">
                    <span className="ug-st-xlabel">이름</span>
                    <div className="ug-st-xfield edit">
                        김하늘
                        <i className="ug-st-xcaret" />
                    </div>
                    <span className="ug-st-xlabel">가입일 · 읽기 전용</span>
                    <div className="ug-st-xfield ro">
                        2024-03-02
                        <Lock size={8} style={{ marginLeft: 'auto' }} />
                    </div>
                </div>
                <Cursor from={[120, 20]} to={[70, 32]} mode="click" />
            </div>
        ),
    },
    {
        id: 'state-indeterminate',
        group: '요소 상태',
        name: '반쯤 체크 (혼합 상태)',
        en: 'Indeterminate state',
        aka: ['indeterminate', '부분 선택', 'Mixed state', 'Partial check'],
        summary:
            '아래 항목 중 일부만 체크됐을 때 위쪽 "전체" 체크박스에 체크 대신 빼기(−) 표시를 넣는 상태예요. 다 체크되면 체크 모양으로 바뀌어요.',
        when: '목록에서 "전체 선택" 체크박스를 둘 때, 가져오기 설정에서 하위 옵션 일부만 고른 모양을 보여 줄 때.',
        tip: 'indeterminate 는 HTML 속성이 아니라 자바스크립트로만 켤 수 있어요. 값은 true/false 가 아니라 "보이는 모양"만 바꿔요.',
        code: `const ref = useRef<HTMLInputElement>(null)
const some = checked.length > 0 && checked.length < total

useEffect(() => {
  if (ref.current) ref.current.indeterminate = some
}, [some])

<input ref={ref} type="checkbox" checked={checked.length === total} />`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-xcbs">
                    <div className="ug-st-xcbrow">
                        <span className="ug-st-xcb on par">
                            <Minus size={8} strokeWidth={3} className="m" />
                            <Check size={8} strokeWidth={3} className="k" />
                        </span>
                        <b>모두 받기</b>
                    </div>
                    <div className="ug-st-xcbrow sub">
                        <span className="ug-st-xcb on c1">
                            <Check size={8} strokeWidth={3} />
                        </span>
                        이메일 알림
                    </div>
                    <div className="ug-st-xcbrow sub">
                        <span className="ug-st-xcb on c2">
                            <Check size={8} strokeWidth={3} />
                        </span>
                        문자 알림
                    </div>
                    <div className="ug-st-xcbrow sub">
                        <span className="ug-st-xcb c3">
                            <Check size={8} strokeWidth={3} />
                        </span>
                        앱 알림
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'state-drag-over',
        group: '요소 상태',
        name: '끌어 놓기 강조',
        en: 'Drag-over / Drop target state',
        aka: ['dragover', 'Drop zone highlight', '드롭 영역', '끌어다 놓기'],
        summary:
            '파일을 끌고 와서 영역 위에 올리면 테두리와 배경이 달라지며 "여기에 놓으면 돼요"라고 알려 주는 상태예요.',
        when: '파일 올리기, 칸반 카드 옮기기처럼 끌어서 놓는 동작이 있는 곳에서 놓을 수 있는 자리를 알려 줄 때.',
        tip: 'dragover 이벤트에서 preventDefault 를 해 주지 않으면 놓기가 막혀요. 놓을 수 없는 곳에서는 강조하지 마세요.',
        code: `const [over, setOver] = useState(false)

<div
  className={over ? 'zone over' : 'zone'}
  onDragOver={(e) => { e.preventDefault(); setOver(true) }}
  onDragLeave={() => setOver(false)}
  onDrop={(e) => { e.preventDefault(); setOver(false) }}
/>`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-xdz">
                    <Upload size={12} />
                    <span className="ug-st-xdz-t">
                        <span className="a">파일을 끌어 놓으세요</span>
                        <span className="b">놓으면 올라가요</span>
                    </span>
                </div>
                <span className="ug-st-xchip">
                    <FileUp size={8} />
                    사진.png
                </span>
            </div>
        ),
    },
    {
        id: 'state-unread-dot',
        group: '요소 상태',
        name: '안 읽음 표시 (점)',
        en: 'Unread indicator',
        aka: ['Unread dot', 'New badge dot', '읽지 않음', '새 글 점'],
        summary:
            '아직 열어 보지 않은 메일이나 알림 앞에 작은 점을 찍고 글씨를 굵게 하는 표시예요. 열어 보면 점이 사라지고 숫자도 줄어요.',
        when: '메일함, 알림 목록, 채팅방 목록처럼 새 소식과 읽은 소식을 한눈에 구별해야 할 때.',
        tip: '점만 쓰면 색을 못 보는 사람이 놓칠 수 있어요. 글씨를 굵게 하거나 "안 읽음"이라는 글자를 숨겨서 함께 달아 주세요.',
        code: `<li class={read ? 'mail' : 'mail unread'}>
  {!read && <span class="dot" aria-label="안 읽음" />}
  {title}
</li>

.unread { font-weight: 700; }
.dot { width: 6px; height: 6px; border-radius: 50%; background: royalblue; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-xmh">
                    <span className="ug-title">받은편지함</span>
                    <span className="ug-st-xcount">
                        <span className="n2">2</span>
                        <span className="n1">1</span>
                    </span>
                </div>
                <div className="ug-st-xmails">
                    <div className="ug-st-xmail m1">
                        <i className="ug-st-xudot" />
                        <span className="t">회의 일정 안내</span>
                    </div>
                    <div className="ug-st-xmail">
                        <i className="ug-st-xudot off" />
                        <span className="t read">배송이 시작됐어요</span>
                    </div>
                    <div className="ug-st-xmail">
                        <i className="ug-st-xudot" />
                        <span className="t">새 댓글이 달렸어요</span>
                    </div>
                </div>
                <Cursor from={[120, 100]} to={[80, 44]} mode="click" />
            </div>
        ),
    },
    /* ───── 결과 알리기 (추가) ───── */
    {
        id: 'state-dirty-form',
        group: '결과 알리기',
        name: '저장 안 한 변경 알림',
        en: 'Unsaved changes (dirty form)',
        aka: ['Dirty state', 'Unsaved changes', '변경 감지', '이탈 경고'],
        summary:
            '입력칸을 고치기만 하고 저장하지 않았을 때 "저장하지 않은 변경이 있어요"라고 알려 주는 상태예요. 이대로 나가면 내용이 사라질 수 있다는 경고예요.',
        when: '프로필 수정, 글쓰기, 설정 화면처럼 오래 입력한 내용을 실수로 잃으면 곤란한 폼에서.',
        tip: '고친 뒤 원래 값으로 돌려놓으면 다시 깨끗한 상태로 돌아가야 해요. 페이지를 떠날 때는 beforeunload 로 한 번 더 물어볼 수 있어요.',
        code: `const dirty = value !== saved

useEffect(() => {
  if (!dirty) return
  const warn = (e: BeforeUnloadEvent) => e.preventDefault()
  window.addEventListener('beforeunload', warn)
  return () => window.removeEventListener('beforeunload', warn)
}, [dirty])

{dirty && <p role="status">저장하지 않은 변경이 있어요</p>}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-xdh">
                    <span className="ug-title">프로필 수정</span>
                    <i className="ug-st-xdd" />
                </div>
                <div className="ug-st-xdi">
                    <span className="a">김하늘</span>
                    <span className="b">김하늘이 좋아요</span>
                </div>
                <div className="ug-st-xbanner">
                    <TriangleAlert size={9} />
                    <span>저장 안 한 변경이 있어요</span>
                    <b>저장</b>
                </div>
            </div>
        ),
    },
    {
        id: 'state-permission-denied',
        group: '결과 알리기',
        name: '권한 없음 (403)',
        en: 'Permission denied / Forbidden',
        aka: ['403', 'Forbidden', 'Access denied', '접근 거부', '권한 부족'],
        summary:
            '로그인은 했지만 이 화면을 볼 자격이 없을 때 보여 주는 상태예요. 자물쇠 그림과 함께 "권한이 없어요"라고 알려 줘요.',
        when: '관리자 전용 메뉴, 다른 사람의 문서, 유료 회원 전용 기능에 권한 없는 사용자가 들어왔을 때.',
        tip: '404(없음)와 403(권한 없음)은 달라요. 왜 못 보는지, 누구에게 요청하면 되는지, 돌아갈 단추를 같이 두세요.',
        code: `if (!user.roles.includes('ADMIN')) {
  return (
    <section role="alert">
      <LockIcon />
      <h2>권한이 없어요</h2>
      <p>관리자에게 문의해 주세요.</p>
      <a href="/">홈으로</a>
    </section>
  )
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-xpl">
                    <span className="ug-st-xrow2 on">내 글</span>
                    <span className="ug-st-xrow2 adm">
                        <Lock size={7} />
                        관리자
                    </span>
                </div>
                <div className="ug-st-xpp ok">
                    <div className="ug-title">내 글</div>
                    <div className="ug-block ug-bg-blue" style={{ height: 30, width: '100%' }} />
                    <Lines widths={[90, 70]} />
                </div>
                <div className="ug-st-xpp no">
                    <span className="ug-st-xlock">
                        <Lock size={13} />
                    </span>
                    <span className="ug-st-xbig">403</span>
                    <span className="ug-title">권한이 없어요</span>
                    <span className="ug-st-xsm">관리자에게 문의해 주세요</span>
                </div>
                <Cursor from={[120, 100]} to={[26, 44]} mode="click" />
            </div>
        ),
    },
    {
        id: 'state-session-timeout',
        group: '결과 알리기',
        name: '세션 만료 경고',
        en: 'Session timeout warning',
        aka: ['Session expiring', '자동 로그아웃', 'Idle timeout', '로그인 시간 만료'],
        summary:
            '한동안 아무것도 안 하면 곧 자동으로 로그아웃된다고 남은 시간을 세어 주는 알림이에요. "계속 사용하기"를 누르면 시간이 다시 늘어나요.',
        when: '은행·관공서·관리자 화면처럼 보안 때문에 일정 시간 뒤 로그인이 끊기는 서비스에서.',
        tip: '갑자기 끊지 말고 끝나기 30초~1분 전에 미리 알려 주세요. 입력 중이던 내용을 잃지 않게 해 주면 더 좋아요.',
        code: `const [left, setLeft] = useState(30)

useEffect(() => {
  const t = setInterval(() => setLeft((s) => s - 1), 1000)
  return () => clearInterval(t)
}, [])

<dialog open>
  곧 로그아웃돼요 ({left}초)
  <button onClick={extend}>계속 사용하기</button>
</dialog>`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-xbgp">
                    <div className="ug-block ug-bg-sky" style={{ height: 40 }} />
                    <Lines widths={[90, 70, 80]} />
                </div>
                <div className="ug-st-xtmo">
                    <div className="ug-st-xmodal">
                        <Clock size={11} />
                        <span className="ug-title">곧 로그아웃돼요</span>
                        <span className="ug-st-xtime">
                            남은 시간
                            <span className="t1">0:30</span>
                            <span className="t2">0:20</span>
                            <span className="t3">0:10</span>
                        </span>
                        <span className="ug-st-xtrack">
                            <i />
                        </span>
                        <span className="ug-btn" style={{ height: 16, fontSize: 7 }}>
                            계속 사용하기
                        </span>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'state-not-found-search',
        group: '결과 알리기',
        name: '검색 결과 없음',
        en: 'No results / Empty search',
        aka: ['Zero results', 'No results found', '결과 없음', 'Search empty state'],
        summary:
            '검색했는데 맞는 것이 하나도 없을 때 빈 화면 대신 보여 주는 안내예요. 왜 비었는지와 다음에 할 일을 알려 줘요.',
        when: '검색, 필터를 걸었더니 0개가 나왔을 때. 철자를 잘못 쳤거나 조건이 너무 까다로울 때가 많아요.',
        tip: '"결과가 없어요"만 쓰지 말고 철자 확인, 다른 검색어, 조건 지우기처럼 할 수 있는 일을 하나는 보여 주세요.',
        code: `{results.length === 0 ? (
  <div role="status">
    <p>'{query}' 결과가 없어요</p>
    <p>철자를 확인하거나 다른 말로 찾아보세요.</p>
    <button onClick={clear}>검색어 지우기</button>
  </div>
) : (
  <List items={results} />
)}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-xsb">
                    <Search size={8} />
                    <span className="ug-st-xq">
                        <span className="ok">제주 맛집</span>
                        <span className="bad">쥐주 맛집</span>
                    </span>
                </div>
                <div className="ug-st-xres2">
                    <div className="ug-row">
                        <span className="ug-thumb ug-bg-peach" />
                        <div className="ug-row-text">
                            <span className="ug-title">제주 흑돼지 거리</span>
                            <span className="ug-line" />
                        </div>
                    </div>
                    <div className="ug-row">
                        <span className="ug-thumb ug-bg-green" />
                        <div className="ug-row-text">
                            <span className="ug-title">애월 해물탕</span>
                            <span className="ug-line" />
                        </div>
                    </div>
                </div>
                <div className="ug-st-xnone">
                    <span className="ug-st-xnicon">
                        <SearchX size={13} />
                    </span>
                    <span className="ug-title">결과가 없어요</span>
                    <span className="ug-st-xsm">철자를 확인하거나 다른 말로 찾아보세요</span>
                </div>
                <Cursor from={[120, 20]} to={[60, 15]} mode="hover" />
            </div>
        ),
    },
    /* ───── 기다리기 · 되돌리기 (추가) ───── */
    {
        id: 'state-upload-progress',
        group: '기다리기 · 되돌리기',
        name: '업로드 진행률',
        en: 'Upload progress',
        aka: ['File upload progress', '올리는 중', 'Progress bar', '퍼센트 표시'],
        summary:
            '파일을 올리는 동안 막대가 차오르고 "50%" 같은 숫자로 얼마나 올라갔는지 알려 주는 모습이에요. 다 되면 완료 표시로 바뀌어요.',
        when: '사진, 영상, 문서처럼 올리는 데 몇 초 이상 걸리는 파일을 보낼 때.',
        tip: '진행률을 알 수 없으면 숫자 대신 계속 도는 표시를 쓰세요. 취소 단추도 같이 두면 좋아요.',
        code: `const xhr = new XMLHttpRequest()
xhr.upload.onprogress = (e) => {
  setPercent(Math.round((e.loaded / e.total) * 100))
}
xhr.send(formData)

<progress value={percent} max={100} />
<span>{percent}%</span>`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-xups">
                    <div className="ug-st-xup done">
                        <span className="ug-st-xokc">
                            <Check size={8} strokeWidth={3} />
                        </span>
                        <span className="ug-st-xfn">여행.jpg</span>
                        <span className="ug-st-xpc">완료</span>
                    </div>
                    <div className="ug-st-xup">
                        <File size={10} />
                        <span className="ug-st-xfn">영상.mp4</span>
                        <span className="ug-st-xpc stack">
                            <span className="s1">25%</span>
                            <span className="s2">50%</span>
                            <span className="s3">75%</span>
                            <span className="s4">100%</span>
                        </span>
                        <span className="ug-st-xtrack full">
                            <i className="ug-st-xfill" />
                        </span>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'state-retry',
        group: '기다리기 · 되돌리기',
        name: '다시 시도',
        en: 'Retry',
        aka: ['Try again', '재시도', 'Retry button', '다시 불러오기'],
        summary:
            '불러오기에 실패했을 때 "다시 시도" 단추를 보여 주는 상태예요. 누르면 다시 불러오는 중으로 바뀌고, 성공하면 내용이 나타나요.',
        when: '인터넷이 잠깐 끊기거나 서버가 바빠서 데이터를 못 가져왔을 때. 새로고침 없이 그 자리에서 다시 해 보게 하고 싶을 때.',
        tip: '무작정 반복하면 서버가 더 힘들어져요. 자동 재시도는 간격을 점점 늘리고 횟수를 제한하세요.',
        code: `const { data, error, refetch, isFetching } = useQuery(...)

{error && (
  <div role="alert">
    <p>불러오지 못했어요</p>
    <button onClick={() => refetch()} disabled={isFetching}>다시 시도</button>
  </div>
)}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-st-xl err">
                    <TriangleAlert size={14} />
                    <span className="ug-title">불러오지 못했어요</span>
                    <span className="ug-st-btn" style={{ height: 20, padding: '0 10px', fontSize: 8 }}>
                        <RotateCw size={8} />
                        다시 시도
                    </span>
                </div>
                <div className="ug-st-xl load">
                    <Loader2 size={14} className="ug-st-spin" />
                    <span className="ug-title">다시 불러오는 중…</span>
                </div>
                <div className="ug-st-xl okl">
                    <div className="ug-row" style={{ width: 140 }}>
                        <span className="ug-thumb ug-bg-blue" />
                        <div className="ug-row-text">
                            <span className="ug-title">공지사항</span>
                            <span className="ug-line" />
                        </div>
                    </div>
                    <div className="ug-row" style={{ width: 140 }}>
                        <span className="ug-thumb ug-bg-green" />
                        <div className="ug-row-text">
                            <span className="ug-title">이벤트 안내</span>
                            <span className="ug-line" />
                        </div>
                    </div>
                </div>
                <Cursor from={[120, 100]} to={[88, 84]} mode="click" />
            </div>
        ),
    },
]
