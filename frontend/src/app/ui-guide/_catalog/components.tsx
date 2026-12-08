import type { CSSProperties } from 'react'
import {
    Bold,
    CalendarDays,
    FileText,
    Italic,
    Star,
    Underline,
    Upload,
    Camera,
    Check,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Download,
    Home,
    Info,
    Link2,
    Mail,
    Menu,
    MessageCircle,
    Minus,
    Pencil,
    Plus,
    Search,
    Settings,
    SlidersHorizontal,
    Bell,
    X,
    Copy,
    Eye,
    EyeOff,
    File as FileIcon,
    Folder,
    Heart,
    Trash2,
} from 'lucide-react'
import type { GuideEntry } from '../types'

/* ── 미리보기 조각 ── */

type CursorMode = 'one' | 'two' | 'hover' | 'drag'

interface CursorOptions {
    /** 시작 위치 (화면 밖에서 들어온다) */
    from: [number, number]
    /** 첫 목표 */
    to: [number, number]
    /** 둘째 목표 (두 번 누를 때) */
    to2?: [number, number]
    mode?: CursorMode
}

/** 마우스 커서. 4초 한 바퀴 동안 목표로 가서 누른다 */
function Cursor({ from, to, to2, mode = 'one' }: CursorOptions) {
    const style = {
        '--x0': `${from[0]}px`,
        '--y0': `${from[1]}px`,
        '--x1': `${to[0]}px`,
        '--y1': `${to[1]}px`,
        ...(to2 ? { '--x2': `${to2[0]}px`, '--y2': `${to2[1]}px` } : {}),
    } as CSSProperties
    const cls = mode === 'one' ? '' : ` ${mode}`
    return <span className={`ug-cursor ug-c-cur${cls}`} style={style} />
}

interface TypedProps {
    text: string
    /** 글자가 다 보일 때의 너비(px) */
    width: number
}

/** 글자가 한 자씩 쳐지는 것처럼 보이는 글 */
function Typed({ text, width }: TypedProps) {
    return (
        <span className="ug-c-typed" style={{ '--w': `${width}px` } as CSSProperties}>
            {text}
        </span>
    )
}

/* ── 용어 목록 ── */

export const COMPONENT_ENTRIES: GuideEntry[] = [
    /* ───── 입력 ───── */
    {
        id: 'text-field',
        group: '입력',
        name: '텍스트 필드',
        en: 'Text field',
        aka: ['텍스트 인풋', 'Text input', '플로팅 라벨', 'Floating label', 'Outlined input'],
        summary:
            '글자를 적는 칸이에요. 요즘은 칸 안에 놓인 안내 글자(라벨)가 눌러서 글을 쓰기 시작하면 위로 올라가 작아지는 "플로팅 라벨"을 많이 써요.',
        when: '이름·이메일·검색어처럼 짧은 글을 받을 때. 긴 글은 텍스트 에어리어(여러 줄 칸)를 써요.',
        tip: '안내 글자(placeholder)를 라벨 대신 쓰면 글을 쓰는 순간 사라져서 무엇을 적던 칸인지 잊어버려요. 라벨은 따로 두는 게 좋아요.',
        code: `<div class="field">
  <input id="name" placeholder=" " />
  <label for="name">이름</label>
</div>

.field { position: relative; }
.field label { position: absolute; left: 8px; top: 10px; transition: .15s; }
/* 칸을 누르거나 글이 있으면 라벨을 위로 */
.field input:focus + label,
.field input:not(:placeholder-shown) + label {
  top: 2px; font-size: 11px; color: royalblue;
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-title">회원가입</div>
                    <div className="ug-c-field">
                        <span className="ug-c-flabel">이름</span>
                        <span className="ug-c-ftext">
                            <Typed text="김민지" width={28} />
                        </span>
                    </div>
                    <div className="ug-c-field idle">
                        <span className="ug-c-flabel idle">이메일</span>
                    </div>
                </div>
                <Cursor from={[140, 108]} to={[110, 44]} />
            </div>
        ),
    },
    {
        id: 'select',
        group: '입력',
        name: '셀렉트',
        en: 'Select',
        aka: ['드롭다운', 'Dropdown', '드롭다운 메뉴', 'Dropdown list', '선택 상자'],
        summary: '칸을 누르면 아래로 목록이 펼쳐지고, 그중 하나를 골라 넣는 부품이에요. 정해진 보기 중에서 꼭 하나만 고르게 해요.',
        when: '도시·카테고리처럼 보기가 정해져 있고 3~15개쯤일 때. 보기가 아주 많으면 콤보박스(검색해서 고르기)가 나아요.',
        tip: '"드롭다운"은 펼쳐지는 모양을 부르는 말이고, "셀렉트"는 고르는 기능을 부르는 말이라 거의 같은 뜻으로 써요. 보기가 2~3개뿐이면 라디오·세그먼트가 한눈에 보여서 더 편해요.',
        code: `<label for="city">도시</label>
<select id="city" name="city">
  <option value="">선택하세요</option>
  <option value="seoul">서울</option>
  <option value="busan">부산</option>
  <option value="jeju">제주</option>
</select>

/* 모양을 직접 꾸미려면 select 대신 버튼 + 목록(role="listbox")으로 만들어요 */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-lbl">도시</div>
                    <div className="ug-c-sel focus">
                        <span className="ug-c-val">
                            <span className="old">선택하세요</span>
                            <span className="new">부산</span>
                        </span>
                        <ChevronDown size={10} />
                    </div>
                </div>
                <div className="ug-c-menu select">
                    <div className="ug-c-opt">서울</div>
                    <div className="ug-c-opt hl">부산</div>
                    <div className="ug-c-opt">제주</div>
                </div>
                <Cursor from={[140, 108]} to={[115, 34]} to2={[115, 76]} mode="two" />
            </div>
        ),
    },
    {
        id: 'combobox',
        group: '입력',
        name: '콤보박스',
        en: 'Combobox',
        aka: ['자동완성', 'Autocomplete', 'Typeahead', '검색 선택', 'Autosuggest'],
        summary: '글자를 치면 맞는 것만 목록으로 추려서 보여 주고, 그중 하나를 골라 넣게 하는 칸이에요. 셀렉트와 텍스트 필드를 합친 모양이라 "콤보"예요.',
        when: '주소·학교·태그처럼 보기가 수십~수천 개라 스크롤로 찾기 어려울 때.',
        tip: '"자동완성"은 입력 중에 추천 글을 띄우는 동작, "콤보박스"는 그 칸의 부품 이름이에요. 방향키로 고르고 엔터로 확정할 수 있어야 해요.',
        code: `<input list="places" placeholder="지역 검색" />
<datalist id="places">
  <option value="서울" />
  <option value="서울역" />
  <option value="서귀포" />
</datalist>

/* 더 예쁘게 하려면 input + role="combobox" + aria-expanded +
   목록(role="listbox")을 직접 만들거나 라이브러리를 써요 */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-lbl">지역 검색</div>
                    <div className="ug-c-sel focus">
                        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                            <Search size={10} />
                            <Typed text="서울" width={18} />
                        </span>
                    </div>
                </div>
                <div className="ug-c-menu suggest">
                    <div className="ug-c-opt hl2">
                        <b>서</b>울
                    </div>
                    <div className="ug-c-opt">
                        <b>서</b>울역
                    </div>
                    <div className="ug-c-opt">
                        <b>서</b>귀포
                    </div>
                </div>
                <Cursor from={[140, 108]} to={[110, 34]} />
            </div>
        ),
    },
    {
        id: 'slider',
        group: '입력',
        name: '슬라이더',
        en: 'Slider',
        aka: ['레인지 슬라이더', 'Range input', '트랙바', 'Track bar', '시크바'],
        summary: '동그란 손잡이를 좌우로 끌어서 어느 범위 안의 값을 고르는 부품이에요. 소리 크기, 밝기, 가격 범위에 많이 써요.',
        when: '정확한 숫자보다 "대충 이만큼"이 중요할 때. 정확한 값이 필요하면 옆에 숫자 칸을 함께 둬요.',
        tip: '손잡이가 두 개면 "범위(레인지) 슬라이더"로, 최소~최대를 한 번에 골라요. 손잡이는 손가락이 닿기 쉽게 최소 24px 이상으로 만들어요.',
        code: `<label>볼륨 <output id="v">60</output></label>
<input type="range" min="0" max="100" value="60"
  oninput="v.textContent = this.value" />

/* 채워진 부분 색칠하기 */
input[type='range'] { accent-color: royalblue; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-title">볼륨</div>
                </div>
                <div className="ug-c-sl">
                    <div className="ug-c-slfill" />
                </div>
                <div className="ug-c-slthumb" />
                <div className="ug-c-slends">
                    <span>0</span>
                    <span>100</span>
                </div>
                <Cursor from={[40, 96]} to={[100, 68]} mode="drag" />
            </div>
        ),
    },
    {
        id: 'quantity-stepper',
        group: '입력',
        name: '수량 스테퍼',
        en: 'Quantity stepper',
        aka: ['넘버 스테퍼', 'Number stepper', '+/- 버튼', 'Spinner', 'Number input'],
        summary: '− 와 + 버튼을 눌러 숫자를 하나씩 줄이고 늘리는 부품이에요. 장바구니의 수량 칸이 대표적이에요.',
        when: '1~10처럼 작은 숫자를 자주 바꿀 때. 키보드로 숫자를 직접 치는 것보다 누르는 게 빠르고 실수가 적어요.',
        tip: '이름이 헷갈려요. "스테퍼"는 단계 표시(1→2→3)를 뜻하기도 해요. 숫자를 올리고 내리는 쪽은 "수량 스테퍼", 단계를 보여 주는 쪽은 "스텝 인디케이터"로 구분해 말하면 좋아요. 최솟값·최댓값에서는 버튼을 흐리게 막아요.',
        code: `<div class="qty">
  <button onclick="n.stepDown()">−</button>
  <input id="n" type="number" min="1" max="5" value="1" />
  <button onclick="n.stepUp()">+</button>
</div>

/* number 입력은 stepUp / stepDown 이 min·max 를 알아서 지켜 줘요 */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-title">캠핑 의자</div>
                    <div className="ug-c-qty">
                        <span className="ug-c-qbtn">
                            <Minus size={11} />
                        </span>
                        <span className="ug-c-qnum">
                            <span className="n1">1</span>
                            <span className="n2">2</span>
                            <span className="n3">3</span>
                        </span>
                        <span className="ug-c-qbtn plus">
                            <Plus size={11} />
                        </span>
                    </div>
                    <div className="ug-c-lbl" style={{ textAlign: 'center' }}>
                        최대 5개까지
                    </div>
                </div>
                <Cursor from={[150, 108]} to={[122, 62]} mode="two" />
            </div>
        ),
    },

    /* ───── 버튼 · 선택 ───── */
    {
        id: 'toggle-switch',
        group: '버튼 · 선택',
        name: '토글 스위치',
        en: 'Toggle switch',
        aka: ['스위치', 'Switch', 'On/Off 토글', 'Toggle'],
        summary: '전등 스위치처럼 켜짐과 꺼짐 두 가지만 오가는 부품이에요. 누르는 즉시 바로 적용되는 게 특징이에요.',
        when: '알림 받기·다크 모드처럼 "지금 바로 켜고 끄는" 설정. 끄고 켠 결과가 곧바로 보여야 어울려요.',
        tip: '체크박스와 달리 "저장" 버튼을 따로 누르지 않아요. 폼을 다 쓰고 한꺼번에 보내는 화면이면 체크박스가 맞아요.',
        code: `<label class="switch">
  <input type="checkbox" role="switch" />
  <span class="knob"></span>
</label>

.switch input { position: absolute; opacity: 0; }
.knob { width: 34px; height: 18px; border-radius: 9px; background: #cbd5e1;
        position: relative; transition: background .2s; }
.knob::after { content: ''; position: absolute; left: 2px; top: 2px; width: 14px; height: 14px;
        border-radius: 50%; background: #fff; transition: transform .2s; }
.switch input:checked + .knob { background: royalblue; }
.switch input:checked + .knob::after { transform: translateX(16px); }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-title">설정</div>
                    <div className="ug-row">
                        <span className="ug-title" style={{ fontSize: 8 }}>
                            알림 받기
                        </span>
                        <span className="ug-c-sw">
                            <span className="ug-c-knob" />
                        </span>
                    </div>
                    <div className="ug-row">
                        <span className="ug-title" style={{ fontSize: 8 }}>
                            소리 끄기
                        </span>
                        <span className="ug-c-sw off">
                            <span className="ug-c-knob" />
                        </span>
                    </div>
                </div>
                <Cursor from={[150, 108]} to={[136, 40]} />
            </div>
        ),
    },
    {
        id: 'segmented-control',
        group: '버튼 · 선택',
        name: '세그먼트 컨트롤',
        en: 'Segmented control',
        aka: ['세그먼티드 버튼', 'Button group', 'Toggle group', 'Pill tabs', '스위처'],
        summary: '버튼 2~4개가 한 줄로 붙어 있고, 그중 하나만 골라진 상태로 보이는 부품이에요. 고른 칸을 알약 모양이 슬라이드해 가요.',
        when: '일간·주간·월간, 리스트·격자처럼 같은 내용을 보는 방식만 바꿀 때.',
        tip: '탭과 비슷하지만 탭은 "다른 내용(페이지)"으로 가고, 세그먼트는 "같은 내용을 다르게 보기"예요. 칸이 5개를 넘으면 셀렉트가 나아요.',
        code: `<div class="seg" role="radiogroup">
  <input type="radio" name="p" id="d" /><label for="d">일간</label>
  <input type="radio" name="p" id="w" checked /><label for="w">주간</label>
  <input type="radio" name="p" id="m" /><label for="m">월간</label>
</div>

.seg input { position: absolute; opacity: 0; }
.seg label { padding: 4px 12px; border-radius: 6px; }
.seg input:checked + label { background: #fff; box-shadow: 0 1px 3px #0003; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-title">내 운동 기록</div>
                    <div className="ug-c-seg">
                        <span className="ug-c-segpill" style={{ position: 'absolute', zIndex: 0 }} />
                        <span>일간</span>
                        <span>주간</span>
                        <span>월간</span>
                    </div>
                    <div className="ug-block ug-bg-blue" style={{ height: 36, marginTop: 6 }} />
                    <div className="ug-line" style={{ width: '70%' }} />
                </div>
                <Cursor from={[150, 108]} to={[82, 38]} to2={[126, 38]} mode="two" />
            </div>
        ),
    },
    {
        id: 'checkbox-radio',
        group: '버튼 · 선택',
        name: '체크박스 · 라디오',
        en: 'Checkbox & Radio button',
        aka: ['체크 상자', '라디오 버튼', 'Option button', '다중 선택', '단일 선택'],
        summary: '체크박스(네모)는 여러 개를 마음대로 켜고 끌 수 있고, 라디오(동그라미)는 한 묶음 안에서 딱 하나만 고를 수 있어요.',
        when: '체크박스는 "관심 분야를 모두 고르세요", 라디오는 "결제 방법을 하나 고르세요"처럼 쓸 때.',
        tip: '라디오는 옛날 라디오의 채널 버튼에서 온 이름이에요. 하나를 누르면 먼저 눌렀던 게 튀어나와요. 라디오는 한 번 고르면 해제할 수 없으니 "선택 안 함" 보기가 필요하면 따로 넣어요.',
        code: `<!-- 체크박스: 이름이 달라도 되고 여러 개 가능 -->
<label><input type="checkbox" name="news" /> 뉴스레터</label>
<label><input type="checkbox" name="sms" /> 문자 알림</label>

<!-- 라디오: name 이 같으면 한 묶음, 하나만 -->
<label><input type="radio" name="pay" value="card" /> 카드</label>
<label><input type="radio" name="pay" value="bank" checked /> 계좌이체</label>`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-cols">
                        <div className="ug-c-col">
                            <div className="ug-c-lbl">체크박스</div>
                            <div className="ug-c-item">
                                <span className="ug-c-cb on">
                                    <Check size={8} strokeWidth={3} />
                                </span>
                                뉴스레터
                            </div>
                            <div className="ug-c-item">
                                <span className="ug-c-cb on flip">
                                    <Check size={8} strokeWidth={3} />
                                </span>
                                문자 알림
                            </div>
                            <div className="ug-c-item">
                                <span className="ug-c-cb">
                                    <Check size={8} strokeWidth={3} />
                                </span>
                                광고
                            </div>
                        </div>
                        <div className="ug-c-col">
                            <div className="ug-c-lbl">라디오</div>
                            <div className="ug-c-item">
                                <span className="ug-c-rd">
                                    <span className="ug-c-dot a" />
                                </span>
                                카드
                            </div>
                            <div className="ug-c-item">
                                <span className="ug-c-rd">
                                    <span className="ug-c-dot b" />
                                </span>
                                계좌
                            </div>
                            <div className="ug-c-item">
                                <span className="ug-c-rd" />
                                현금
                            </div>
                        </div>
                    </div>
                </div>
                <Cursor from={[60, 108]} to={[14, 52]} to2={[98, 52]} mode="two" />
            </div>
        ),
    },
    {
        id: 'chip',
        group: '버튼 · 선택',
        name: '칩',
        en: 'Chip',
        aka: ['태그', 'Tag', '필터 칩', 'Filter chip', '라벨 알약', 'Pill'],
        summary: '알약 모양의 작은 버튼이에요. 눌러서 켜는 "필터 칩", 입력한 값이 쌓이는 "입력 칩"(× 로 지움), 분류를 붙이는 "태그"로 쓰여요.',
        when: '관심 분야 고르기, 검색 필터, 이메일 받는 사람 목록처럼 짧은 값을 여러 개 다룰 때.',
        tip: '"칩(Chip)"은 머티리얼 디자인 쪽 이름이고, 일반 웹에서는 "태그"나 "필" 이라고도 해요. 뜻은 같아도 누를 수 있는지(칩)와 보기만 하는지(태그)로 나누어 쓰기도 해요.',
        code: `<button class="chip is-on" aria-pressed="true">기획</button>
<span class="chip">Next <button aria-label="Next 지우기">×</button></span>

.chip { display: inline-flex; align-items: center; gap: 4px;
        padding: 3px 10px; border-radius: 999px; border: 1px solid #cbd5e1; }
.chip.is-on { background: #e0e9ff; border-color: royalblue; color: royalblue; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-lbl">관심 분야</div>
                    <div className="ug-c-chips">
                        <span className="ug-c-chip">디자인</span>
                        <span className="ug-c-chip">개발</span>
                        <span className="ug-c-chip sel">기획</span>
                    </div>
                    <div className="ug-c-lbl" style={{ marginTop: 6 }}>
                        태그
                    </div>
                    <div className="ug-c-chips">
                        <span className="ug-c-chip tag">
                            React <X size={8} />
                        </span>
                        <span className="ug-c-chip tag pop">
                            Next <X size={8} />
                        </span>
                    </div>
                </div>
                <Cursor from={[150, 108]} to={[108, 36]} />
            </div>
        ),
    },
    {
        id: 'fab',
        group: '버튼 · 선택',
        name: 'FAB',
        en: 'Floating action button',
        aka: ['플로팅 버튼', 'FAB', '스피드 다이얼', 'Speed dial', '둥둥 떠 있는 버튼'],
        summary: '화면 구석에 둥둥 떠 있는 동그란 버튼이에요. 그 화면에서 가장 중요한 행동 하나(글쓰기·추가)를 가리켜요. 누르면 작은 버튼들이 펼쳐지기도 해요(스피드 다이얼).',
        when: '메일 쓰기, 새 메모, 새 채팅처럼 그 화면의 대표 동작이 하나로 정해질 때. 주로 휴대폰 화면.',
        tip: '대표 동작이 여러 개라면 FAB 를 쓰지 않는 게 좋아요. 목록 맨 끝 내용을 가리지 않게 아래 여백을 남겨요.',
        code: `<button class="fab" aria-label="글쓰기">+</button>

.fab {
  position: fixed; right: 16px; bottom: 16px;
  width: 52px; height: 52px; border-radius: 50%;
  background: royalblue; color: #fff; font-size: 24px;
  box-shadow: 0 4px 12px #0003;
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-title">받은 글</div>
                    <div className="ug-line strong" style={{ width: '70%' }} />
                    <div className="ug-line" style={{ width: '90%' }} />
                    <div className="ug-line" style={{ width: '60%' }} />
                </div>
                <div className="ug-c-mini m2" style={{ bottom: 78 }}>
                    <i>사진</i>
                    <b>
                        <Camera size={11} />
                    </b>
                </div>
                <div className="ug-c-mini" style={{ bottom: 48 }}>
                    <i>글쓰기</i>
                    <b>
                        <Pencil size={11} />
                    </b>
                </div>
                <div className="ug-c-fab">
                    <Plus size={16} />
                </div>
                <Cursor from={[100, 118]} to={[140, 96]} />
            </div>
        ),
    },

    /* ───── 겹쳐 뜨는 것 ───── */
    {
        id: 'modal',
        group: '겹쳐 뜨는 것',
        name: '모달',
        en: 'Modal',
        aka: ['다이얼로그', 'Dialog', '모달 창', 'Lightbox', '팝업 창'],
        summary: '화면 한가운데 떠서 뒤를 어둡게 가리는 창이에요. 이 창에서 답을 할 때까지 뒤 화면은 눌러지지 않아요.',
        when: '"정말 삭제할까요?"처럼 꼭 확인하거나 꼭 입력해야 하는 순간. 자주 쓰면 사용자가 짜증을 내요.',
        tip: '"모달"은 뒤를 막는다는 성질이고 "다이얼로그"는 대화창이라는 모양 이름이라 둘을 섞어 불러요. 뒤를 막지 않는 것은 "비모달"이라고 해요. Esc 로 닫히고, 열린 동안 포커스가 창 안에서만 돌아야 해요.',
        code: `<dialog id="dlg">
  <p>삭제할까요?</p>
  <button onclick="dlg.close()">취소</button>
  <button>삭제</button>
</dialog>

<button onclick="dlg.showModal()">삭제하기</button>

/* showModal() 이 뒷배경, Esc 닫기, 포커스 가두기를 알아서 해 줘요 */
dialog::backdrop { background: rgba(0, 0, 0, .4); }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-title">내 사진</div>
                    <div className="ug-line" style={{ width: '80%' }} />
                    <div className="ug-line" style={{ width: '55%' }} />
                    <span className="ug-c-dbtn danger" style={{ alignSelf: 'flex-start', marginTop: 8 }}>
                        삭제
                    </span>
                </div>
                <div className="ug-c-dim" />
                <div className="ug-c-dialog">
                    <div className="ug-title">삭제할까요?</div>
                    <div className="ug-line" />
                    <div className="ug-line" style={{ width: '70%' }} />
                    <div className="btns">
                        <span className="ug-c-dbtn ghost">취소</span>
                        <span className="ug-c-dbtn danger">삭제</span>
                    </div>
                </div>
                <Cursor from={[150, 108]} to={[24, 62]} to2={[82, 84]} mode="two" />
            </div>
        ),
    },
    {
        id: 'bottom-sheet',
        group: '겹쳐 뜨는 것',
        name: '바텀 시트',
        en: 'Bottom sheet',
        aka: ['액션 시트', 'Action sheet', '하단 시트', '바텀 드로어', 'Bottom drawer'],
        summary: '화면 아래에서 위로 쓱 올라오는 판이에요. 엄지손가락이 닿기 쉬워서 휴대폰에서 많이 써요. 위의 작은 막대를 잡고 내려서 닫아요.',
        when: '공유하기·정렬 고르기·옵션 선택처럼 보기가 몇 개 있고, 그 화면 위에서 바로 골라야 할 때(휴대폰).',
        tip: '아이폰에서는 "액션 시트"라고 불러요. 반쯤 열린 것과 꽉 찬 것 두 단계를 두는 경우가 많아요(스냅 포인트).',
        code: `.sheet {
  position: fixed; left: 0; right: 0; bottom: 0;
  border-radius: 16px 16px 0 0; background: #fff;
  transform: translateY(100%);      /* 평소엔 화면 아래로 숨김 */
  transition: transform .3s ease;
}
.sheet.is-open { transform: translateY(0); }

.backdrop { position: fixed; inset: 0; background: rgba(0, 0, 0, .4); }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-title">오늘의 글</div>
                    <div className="ug-block ug-bg-peach" style={{ height: 30 }} />
                    <div className="ug-line" style={{ width: '80%' }} />
                    <span className="ug-c-dbtn outline" style={{ alignSelf: 'flex-start' }}>
                        공유
                    </span>
                </div>
                <div className="ug-c-dim" />
                <div className="ug-c-sheet">
                    <span className="ug-c-handle" />
                    <div className="ug-title">공유하기</div>
                    <div className="ug-c-share">
                        <span>
                            <b className="ug-bg-blue">
                                <Link2 size={11} />
                            </b>
                            <i />
                        </span>
                        <span>
                            <b className="ug-bg-green">
                                <MessageCircle size={11} />
                            </b>
                            <i />
                        </span>
                        <span>
                            <b className="ug-bg-yellow">
                                <Mail size={11} />
                            </b>
                            <i />
                        </span>
                        <span>
                            <b className="ug-bg-pink">
                                <Download size={11} />
                            </b>
                            <i />
                        </span>
                    </div>
                </div>
                <Cursor from={[150, 108]} to={[24, 62]} to2={[85, 22]} mode="two" />
            </div>
        ),
    },
    {
        id: 'drawer',
        group: '겹쳐 뜨는 것',
        name: '드로어',
        en: 'Drawer',
        aka: ['사이드 시트', 'Side sheet', '오프캔버스', 'Off-canvas', '슬라이드 오버', 'Slide-over', '햄버거 메뉴'],
        summary: '화면 옆(주로 왼쪽)에서 서랍처럼 밀려 나오는 판이에요. 평소엔 숨어 있다가 햄버거 버튼을 누르면 나타나요.',
        when: '휴대폰의 메뉴 목록, 장바구니·필터처럼 옆에 잠깐 꺼내 보는 패널.',
        tip: '이름이 정말 많아요. Drawer = Side sheet = Off-canvas(부트스트랩) = Slide-over(오른쪽에서 나오는 것). 모두 같은 부품이에요. 모달과 달리 한쪽 가장자리에 붙어 있어요.',
        code: `<button onclick="nav.classList.add('is-open')" aria-label="메뉴 열기">☰</button>

<nav id="nav" class="drawer">…메뉴…</nav>

.drawer {
  position: fixed; top: 0; bottom: 0; left: 0; width: 260px;
  transform: translateX(-100%);
  transition: transform .3s ease;
}
.drawer.is-open { transform: translateX(0); }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-head" style={{ justifyContent: 'flex-start', gap: 8 }}>
                        <Menu size={12} />
                        <span className="ug-title">내 앱</span>
                    </div>
                    <div className="ug-block ug-bg-lavender" style={{ height: 34 }} />
                    <div className="ug-line" style={{ width: '70%' }} />
                    <div className="ug-line" style={{ width: '85%' }} />
                </div>
                <div className="ug-c-dim" />
                <div className="ug-c-drawer">
                    <div className="who">
                        <b className="ug-bg-sky" />
                        <span className="ug-title" style={{ fontSize: 8 }}>
                            민지
                        </span>
                    </div>
                    <div className="ug-c-menuitem on">
                        <Home size={10} />홈
                    </div>
                    <div className="ug-c-menuitem">
                        <Bell size={10} />
                        알림
                    </div>
                    <div className="ug-c-menuitem">
                        <Settings size={10} />
                        설정
                    </div>
                </div>
                <Cursor from={[150, 108]} to={[10, 12]} to2={[145, 70]} mode="two" />
            </div>
        ),
    },
    {
        id: 'toast',
        group: '겹쳐 뜨는 것',
        name: '토스트',
        en: 'Toast',
        aka: ['스낵바', 'Snackbar', '알림 메시지', 'Flash message', '토스트 메시지'],
        summary: '화면 구석에 잠깐 떴다가 알아서 사라지는 작은 알림이에요. 식빵이 토스터에서 튀어나오는 것 같아서 토스트예요.',
        when: '"저장했어요", "복사됐어요"처럼 일이 잘 끝났다고 짧게 알릴 때. 사용자가 꼭 읽어야 하는 내용은 모달을 써요.',
        tip: '구글 머티리얼에서는 "스낵바"라고 부르며 "되돌리기" 같은 버튼이 붙은 것을 뜻해요. 토스트는 버튼 없는 단순 알림을 뜻하는 경우가 많아요. 3~5초 뒤 사라지게 하고, 스크린 리더용으로 role="status" 를 붙여요.',
        code: `<div class="toast" role="status">저장했어요</div>

.toast {
  position: fixed; left: 50%; bottom: 24px; transform: translate(-50%, 20px);
  padding: 10px 16px; border-radius: 8px; background: #1f2937; color: #fff;
  opacity: 0; transition: .25s;
}
.toast.is-show { opacity: 1; transform: translate(-50%, 0); }

/* 보여 주고 3초 뒤 숨기기 */
toast.classList.add('is-show')
setTimeout(() => toast.classList.remove('is-show'), 3000)`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-title">메모 쓰기</div>
                    <div className="ug-line" style={{ width: '85%' }} />
                    <div className="ug-line" style={{ width: '65%' }} />
                    <span className="ug-btn" style={{ alignSelf: 'flex-start', marginTop: 8 }}>
                        저장
                    </span>
                </div>
                <div className="ug-c-toast">
                    <Check size={10} color="var(--ug-success)" strokeWidth={3} />
                    저장했어요
                    <span className="act">되돌리기</span>
                </div>
                <Cursor from={[150, 108]} to={[24, 56]} />
            </div>
        ),
    },
    {
        id: 'tooltip',
        group: '겹쳐 뜨는 것',
        name: '툴팁',
        en: 'Tooltip',
        aka: ['말풍선 도움말', 'Hint', 'Hover tip', '마우스 오버 설명'],
        summary: '아이콘 위에 마우스를 올리면 작은 말풍선으로 뜻을 알려 주는 부품이에요. 글자만 짧게 들어가고, 누를 수는 없어요.',
        when: '글자 없는 아이콘 버튼의 이름, 줄임말의 풀이처럼 한두 마디 설명이 필요할 때.',
        tip: '툴팁과 팝오버의 차이: 툴팁은 "글자 한두 줄, 눌러지지 않음, 마우스를 올리면 뜸". 팝오버는 "버튼·입력이 들어 있고, 눌러야 뜸". 휴대폰은 마우스 올리기가 없어서 툴팁에 중요한 정보를 넣지 마요.',
        code: `<button aria-describedby="tip1">
  <svg aria-hidden="true">…</svg>
</button>
<span id="tip1" role="tooltip">설정 열기</span>

.tip { opacity: 0; pointer-events: none; transition: opacity .15s; }
button:hover + .tip,
button:focus-visible + .tip { opacity: 1; }
/* 키보드로 포커스해도 보이게 하는 게 중요해요 */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-title">도구</div>
                </div>
                <div className="ug-c-icons">
                    <span className="ug-c-ib">
                        <Home size={13} />
                    </span>
                    <span className="ug-c-ib hov">
                        <Settings size={13} />
                    </span>
                    <span className="ug-c-ib">
                        <Info size={13} />
                    </span>
                </div>
                <div className="ug-c-tipwrap">
                    <span className="ug-c-tip">설정 열기</span>
                </div>
                <Cursor from={[140, 108]} to={[88, 72]} mode="hover" />
            </div>
        ),
    },
    {
        id: 'popover',
        group: '겹쳐 뜨는 것',
        name: '팝오버',
        en: 'Popover',
        aka: ['팝업 메뉴', 'Popup', '플로팅 패널', 'Dropdown panel', '말풍선 패널'],
        summary: '버튼 바로 옆에 말풍선처럼 붙어서 뜨는 작은 패널이에요. 안에 버튼·체크박스 같은 걸 넣을 수 있어요.',
        when: '필터 고르기, 프로필 메뉴, 색 고르기처럼 작은 선택 화면을 버튼 옆에 잠깐 열 때.',
        tip: '툴팁은 보기만, 팝오버는 눌러서 조작. 바깥을 누르거나 Esc 를 누르면 닫혀야 해요. 모달과 달리 뒷배경을 어둡게 하지 않아요.',
        code: `<button popovertarget="filter">필터</button>
<div id="filter" popover>
  <label><input type="checkbox" /> 최신순</label>
  <label><input type="checkbox" /> 인기순</label>
</div>

/* popover 속성이 열고 닫기, 바깥 눌러 닫기, Esc 를 알아서 해 줘요 */
[popover] { border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-head">
                        <span className="ug-title">상품 목록</span>
                        <span className="ug-c-fbtn">
                            <SlidersHorizontal size={9} />
                            필터
                        </span>
                    </div>
                    <div className="ug-line" style={{ width: '90%' }} />
                    <div className="ug-line" style={{ width: '70%' }} />
                </div>
                <div className="ug-c-pop">
                    <div className="ug-c-item">
                        <span className="ug-c-cb on">
                            <Check size={8} strokeWidth={3} />
                        </span>
                        최신순
                    </div>
                    <div className="ug-c-item">
                        <span className="ug-c-cb">
                            <Check size={8} strokeWidth={3} />
                        </span>
                        인기순
                    </div>
                    <div className="ug-c-item">
                        <span className="ug-c-cb">
                            <Check size={8} strokeWidth={3} />
                        </span>
                        낮은 가격순
                    </div>
                </div>
                <Cursor from={[100, 108]} to={[130, 22]} />
            </div>
        ),
    },

    /* ───── 보여 주기 ───── */
    {
        id: 'tabs',
        group: '보여 주기',
        name: '탭',
        en: 'Tabs',
        aka: ['탭 바', 'Tab bar', 'Tab navigation', '탭 메뉴'],
        summary: '위에 줄지어 있는 이름표 중 하나를 누르면 아래 내용이 바뀌는 부품이에요. 고른 탭 아래의 밑줄(인디케이터)이 미끄러져 가요.',
        when: '같은 화면 안에서 홈·검색·내정보처럼 서로 다른 묶음의 내용을 오갈 때.',
        tip: '탭을 눌러도 주소(페이지)는 그대로이거나 가볍게만 바뀌어요. 아래 내용이 모두 비슷한 모양이고 보는 방식만 다르다면 세그먼트 컨트롤이 어울려요.',
        code: `<div role="tablist">
  <button role="tab" aria-selected="true" aria-controls="p1">홈</button>
  <button role="tab" aria-selected="false" aria-controls="p2">검색</button>
</div>
<div role="tabpanel" id="p1">…</div>
<div role="tabpanel" id="p2" hidden>…</div>

/* 밑줄은 선택된 탭의 left·width 로 옮겨요 */
.indicator { transition: transform .25s ease; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-tabs">
                    <span>홈</span>
                    <span>검색</span>
                    <span>내정보</span>
                    <i className="ug-c-tabind" />
                </div>
                <div className="ug-c-pane p1">
                    <div className="ug-block ug-bg-peach" style={{ height: 34 }} />
                    <div className="ug-line" style={{ width: '80%' }} />
                    <div className="ug-line" style={{ width: '55%' }} />
                </div>
                <div className="ug-c-pane p2">
                    <div className="ug-block ug-bg-blue" style={{ height: 34 }} />
                    <div className="ug-line" style={{ width: '65%' }} />
                    <div className="ug-line" style={{ width: '85%' }} />
                </div>
                <div className="ug-c-pane p3">
                    <div className="ug-block ug-bg-green" style={{ height: 34 }} />
                    <div className="ug-line" style={{ width: '90%' }} />
                    <div className="ug-line" style={{ width: '45%' }} />
                </div>
                <Cursor from={[150, 108]} to={[80, 18]} to2={[120, 18]} mode="two" />
            </div>
        ),
    },
    {
        id: 'accordion',
        group: '보여 주기',
        name: '아코디언',
        en: 'Accordion',
        aka: ['펼침 목록', 'Collapse', 'Collapsible', 'Expandable', 'FAQ 목록', 'Disclosure'],
        summary: '제목을 누르면 그 아래 내용이 펼쳐지고, 다시 누르면 접히는 목록이에요. 악기 아코디언의 주름처럼 늘었다 줄어요.',
        when: '자주 묻는 질문(FAQ), 긴 설정 목록처럼 내용이 많아서 일단 제목만 훑어보게 하고 싶을 때.',
        tip: '"하나 펼치면 나머지는 접히는" 방식과 "여러 개를 동시에 펼치는" 방식이 있어요. HTML 의 details/summary 로 가장 쉽게 만들 수 있어요.',
        code: `<details name="faq">
  <summary>환불할 수 있나요?</summary>
  <p>구매 후 7일 안에 가능해요.</p>
</details>
<details name="faq">
  <summary>배송은 얼마나 걸려요?</summary>
  <p>보통 2~3일 걸려요.</p>
</details>

/* name 이 같으면 하나만 열려요 (최신 브라우저) */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad" style={{ gap: 5 }}>
                    <div className="ug-c-acc">
                        <div className="ug-c-acchead">
                            배송은 얼마나 걸려요?
                            <ChevronDown size={10} />
                        </div>
                    </div>
                    <div className="ug-c-acc">
                        <div className="ug-c-acchead open">
                            환불할 수 있나요?
                            <ChevronDown size={10} />
                        </div>
                        <div className="ug-c-accbody">
                            <div className="ug-line" style={{ width: '90%' }} />
                            <div className="ug-line" style={{ width: '60%' }} />
                        </div>
                    </div>
                    <div className="ug-c-acc">
                        <div className="ug-c-acchead">
                            회원 탈퇴는 어떻게 하나요?
                            <ChevronDown size={10} />
                        </div>
                    </div>
                </div>
                <Cursor from={[150, 108]} to={[125, 46]} />
            </div>
        ),
    },
    {
        id: 'badge',
        group: '보여 주기',
        name: '배지',
        en: 'Badge',
        aka: ['뱃지', '카운터', 'Counter', '알림 점', 'Notification dot', 'NEW 표시'],
        summary: '아이콘이나 글 옆에 붙는 작은 표시예요. 숫자(안 읽은 알림 3개)나 점(새 소식 있음), "NEW" 글자로 상태를 알려 줘요.',
        when: '안 읽은 알림·메일 수, 새로 생긴 메뉴, 장바구니 담긴 개수처럼 "뭔가 있어요"를 눈에 띄게 알릴 때.',
        tip: '숫자가 너무 크면 "99+"로 줄여요. 점 모양은 숫자 없이 "있다/없다"만 알려요. 칩/태그와 달리 배지는 누르는 부품이 아니라 표시일 뿐이에요.',
        code: `<button class="bell">
  <svg aria-hidden="true">…</svg>
  <span class="badge" aria-label="안 읽은 알림 3개">3</span>
</button>

.bell { position: relative; }
.badge {
  position: absolute; top: -4px; right: -4px;
  min-width: 16px; height: 16px; border-radius: 8px;
  background: #ef4444; color: #fff; font-size: 11px; text-align: center;
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-bicons">
                        <span className="ug-c-ib">
                            <Bell size={15} />
                            <span className="ug-c-count">3</span>
                        </span>
                        <span className="ug-c-ib">
                            <Mail size={15} />
                            <span className="ug-c-dotbadge" />
                        </span>
                    </div>
                    <div className="ug-row">
                        <span className="ug-title" style={{ fontSize: 8 }}>
                            새 소식
                        </span>
                        <span className="ug-c-pill">NEW</span>
                    </div>
                    <div className="ug-row">
                        <span className="ug-title" style={{ fontSize: 8 }}>
                            받은 편지함
                        </span>
                        <span className="ug-c-pill soft">12</span>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'pagination',
        group: '보여 주기',
        name: '페이지네이션',
        en: 'Pagination',
        aka: ['페이징', 'Paging', '페이지 번호', 'Page navigation', '페이저', 'Pager'],
        summary: '긴 목록을 여러 쪽으로 나누고 1 2 3… 번호와 ‹ › 화살표로 쪽을 넘기는 부품이에요. 책의 쪽 번호와 같아요.',
        when: '게시판·검색 결과처럼 항목이 많고, 사용자가 "몇 쪽쯤에 있는지"를 알아야 하거나 주소를 공유해야 할 때.',
        tip: '끝없이 아래로 내리는 무한 스크롤과는 달리 쪽 번호가 있어서 되돌아오기·공유하기 쉬워요. 쪽이 아주 많으면 1 … 4 5 6 … 20 처럼 가운데만 보여 줘요.',
        code: `<nav aria-label="쪽 이동">
  <button aria-label="이전">‹</button>
  <button>1</button>
  <button aria-current="page">2</button>
  <button>3</button>
  <button aria-label="다음">›</button>
</nav>

/* 서버에는 쪽 번호와 쪽당 개수를 보내요 */
fetch('/api/posts?page=2&size=10')`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-title">후기 128개</div>
                    <div className="ug-c-list">
                        <div className="ug-row">
                            <span className="ug-thumb ug-bg-peach" />
                            <span className="ug-row-text">
                                <span className="ug-line strong" />
                            </span>
                        </div>
                        <div className="ug-row">
                            <span className="ug-thumb ug-bg-blue" />
                            <span className="ug-row-text">
                                <span className="ug-line strong" />
                            </span>
                        </div>
                        <div className="ug-row">
                            <span className="ug-thumb ug-bg-green" />
                            <span className="ug-row-text">
                                <span className="ug-line strong" />
                            </span>
                        </div>
                    </div>
                </div>
                <div className="ug-c-pg">
                    <i className="ug-c-pgind" />
                    <span className="arrow">
                        <ChevronLeft size={10} />
                    </span>
                    <span>1</span>
                    <span>2</span>
                    <span>3</span>
                    <span>4</span>
                    <span>5</span>
                    <span className="arrow">
                        <ChevronRight size={10} />
                    </span>
                </div>
                <Cursor from={[150, 80]} to={[82, 100]} to2={[148, 100]} mode="two" />
            </div>
        ),
    },
    {
        id: 'step-indicator',
        group: '보여 주기',
        name: '스텝 인디케이터',
        en: 'Step indicator',
        aka: ['스테퍼', 'Stepper', '진행 단계 표시', 'Wizard steps', '체크아웃 단계', 'Progress steps'],
        summary: '1 → 2 → 3 → 4 처럼 "지금 몇 번째 단계인지"를 동그라미와 선으로 보여 주는 부품이에요. 끝낸 단계는 색이 칠해져요.',
        when: '회원가입, 주문·결제처럼 여러 화면을 차례대로 거치는 흐름에서 남은 길을 알려 줄 때.',
        tip: '"스테퍼"라고만 하면 수량 +/- 부품과 헷갈려요. 단계 표시는 "스텝 인디케이터"나 "위저드(Wizard)"라고 구분해 불러요. 단계는 3~5개가 적당해요.',
        code: `<ol class="steps">
  <li class="done">장바구니</li>
  <li class="done">주문서</li>
  <li aria-current="step">결제</li>
  <li>완료</li>
</ol>

.steps li::before { content: counter(s); counter-increment: s;
  border: 2px solid #cbd5e1; border-radius: 50%; }
.steps .done::before { background: royalblue; border-color: royalblue; color: #fff; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-title">주문 진행</div>
                    <div className="ug-c-steps">
                        <div className="ug-c-stline">
                            <div className="ug-c-stfill" />
                        </div>
                        <div className="ug-c-step done">
                            <b>1</b>
                            장바구니
                        </div>
                        <div className="ug-c-step done s2">
                            <b>2</b>
                            주문서
                        </div>
                        <div className="ug-c-step done s3">
                            <b>3</b>
                            결제
                        </div>
                        <div className="ug-c-step s4">
                            <b>4</b>
                            완료
                        </div>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'progress',
        group: '보여 주기',
        name: '진행 표시',
        en: 'Progress indicator',
        aka: ['프로그레스 바', 'Progress bar', '프로그레스 링', 'Spinner', '로딩 바', 'Loader'],
        summary: '일이 얼마나 진행됐는지 막대나 동그란 고리로 보여 줘요. 얼마나 걸릴지 모를 때는 끝없이 도는 "불확정(인디터미닛)" 모양을 써요.',
        when: '파일 올리기·다운로드처럼 몇 초 이상 걸리는 일을 기다리게 할 때. 퍼센트를 알면 막대, 모르면 도는 모양.',
        tip: '1초도 안 걸리는 일에는 오히려 깜빡여서 방해돼요. 막대 옆에 "70%"처럼 숫자를 같이 쓰면 더 믿음이 가요. 화면 읽기용으로 role="progressbar" 에 aria-valuenow 를 붙여요.',
        code: `<!-- 퍼센트를 알 때 -->
<progress value="70" max="100">70%</progress>

<!-- 모를 때: value 를 빼면 끝없이 도는 모양 -->
<progress></progress>

/* 직접 그린 막대 */
.bar { height: 8px; background: #e5e7eb; border-radius: 4px; }
.bar > i { display: block; height: 100%; width: 70%; background: royalblue; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-lbl">사진 올리는 중…</div>
                    <div className="ug-c-track">
                        <div className="ug-c-bar" />
                    </div>
                    <div className="ug-c-ringrow">
                        <svg className="ug-c-ringsvg" width="36" height="36" viewBox="0 0 36 36">
                            <circle className="ug-c-ringbg" cx="18" cy="18" r="14" />
                            <circle className="ug-c-ring" cx="18" cy="18" r="14" />
                        </svg>
                        <div className="col">
                            <div className="ug-c-lbl">불러오는 중</div>
                            <div className="ug-c-track thin">
                                <div className="ug-c-ind" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        ),
    },

    /* ───── 추가: 입력 ───── */
    {
        id: 'date-picker',
        group: '입력',
        name: '데이트 피커',
        en: 'Date picker',
        aka: ['날짜 선택기', 'Calendar picker', '캘린더 팝업', 'Date range picker (기간 선택)'],
        summary: '날짜 칸을 누르면 달력이 펼쳐지고, 날짜를 눌러 고르는 부품이에요. 시작일과 종료일을 이어서 고르면 "기간 선택"이 돼요.',
        when: '예약일·생일·조회 기간처럼 날짜를 받을 때. 직접 숫자를 치면 틀리기 쉬워서 달력으로 고르게 해요.',
        tip: '지난 날짜나 쉬는 날은 흐리게 막아 두면 실수를 줄일 수 있어요. 키보드로도 입력할 수 있게 해 주세요.',
        code: `<!-- 가장 간단한 방법: 브라우저 기본 달력 -->
<label for="d">예약일</label>
<input id="d" type="date" min="2026-12-01" />

<!-- 기간은 칸 두 개 -->
<input type="date" name="from" />
<input type="date" name="to" />

/* 모양을 꾸미려면 라이브러리(react-day-picker 등)나 직접 만든 달력을 써요 */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-sel focus">
                        <span className="ug-c-val">
                            <span className="old">날짜 선택</span>
                            <span className="new">12/10 ~ 12/16</span>
                        </span>
                        <CalendarDays size={10} />
                    </div>
                </div>
                <div className="ug-c-cal">
                    <div className="hd">2026년 12월</div>
                    <div className="grid">
                        {Array.from({ length: 28 }, (_, i) => {
                            const day = i + 1
                            const cls = day === 10 ? 's' : day === 16 ? 'e' : day > 10 && day < 16 ? 'm' : ''
                            return (
                                <span key={day} className={`d ${cls}`}>
                                    {day}
                                </span>
                            )
                        })}
                    </div>
                </div>
                <Cursor from={[140, 108]} to={[58, 70]} to2={[37, 84]} mode="two" />
            </div>
        ),
    },
    {
        id: 'dropzone',
        group: '입력',
        name: '파일 업로드 영역',
        en: 'Dropzone',
        aka: ['드래그 앤 드롭 업로드', 'Drag & drop upload', '파일 끌어 놓기', 'File dropper'],
        summary: '점선 상자 위로 파일을 끌어다 놓으면 올라가는 부품이에요. 놓는 순간 진행 막대가 차오르며 올라가는 중임을 알려 줘요.',
        when: '사진·문서·엑셀을 올릴 때. "파일 선택" 버튼도 같이 두면 끌어 놓기가 어려운 사람도 쓸 수 있어요.',
        tip: '파일을 끌고 오면 상자의 색이 바뀌어 "여기에 놓아도 돼요"를 알려 주세요. 올릴 수 있는 종류와 크기도 미리 적어 두면 좋아요.',
        code: `<div id="drop" class="dropzone">파일을 끌어다 놓으세요</div>
<input type="file" id="pick" hidden multiple />

drop.addEventListener('dragover', (e) => {
  e.preventDefault()                    // 놓기를 허락한다
  drop.classList.add('over')            // 색을 바꿔 알려 준다
})
drop.addEventListener('drop', (e) => {
  e.preventDefault()
  upload(e.dataTransfer.files)
})`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-dz">
                    <Upload size={15} />
                    <span>파일을 끌어다 놓으세요</span>
                </div>
                <div className="ug-c-dzfile">
                    <FileText size={13} />
                </div>
                <div className="ug-c-dzrow">
                    <FileText size={11} />
                    <div className="col">
                        <span>리포트.pdf</span>
                        <div className="trk">
                            <div className="fill" />
                        </div>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'rating',
        group: '입력',
        name: '별점',
        en: 'Rating',
        aka: ['별 평가', 'Star rating', '평점 입력', 'Review stars'],
        summary: '별 다섯 개 중 몇 개를 채울지 눌러서 점수를 매기는 부품이에요. 마우스를 올리면 그 별까지 미리 채워져 보여요.',
        when: '상품 후기, 앱 평가, 만족도 조사. 숫자로 쓰게 하는 것보다 누르기 쉽고 직관적이에요.',
        tip: '별만으로는 몇 점인지 알려 주지 못해서 "4점"처럼 글자도 함께 두면 좋아요. 반 개 별(0.5점)을 쓰면 더 세밀해져요.',
        code: `<div class="rating" role="radiogroup" aria-label="별점">
  <button role="radio" aria-checked="true">★</button>
  <button role="radio">★</button>
  <button role="radio">★</button>
  <button role="radio">★</button>
  <button role="radio">★</button>
</div>

/* 올린 별까지 채우기 */
.rating:has(button:hover) button { color: #d1d5db; }
.rating button:hover,
.rating button:has(~ button:hover) { color: #f59e0b; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-lbl">이 책 어땠나요?</div>
                    <div className="ug-c-stars">
                        {[0, 1, 2, 3, 4].map((i) => (
                            <span key={i} className="ug-c-star" style={{ '--i': i } as CSSProperties}>
                                <Star size={18} className="bg" />
                                <Star size={18} className={i === 4 ? 'fg off' : 'fg'} />
                            </span>
                        ))}
                    </div>
                    <div className="ug-c-lbl center">4점 · 좋아요</div>
                </div>
                <Cursor from={[140, 108]} to={[104, 36]} mode="hover" />
            </div>
        ),
    },
    {
        id: 'tag-input',
        group: '입력',
        name: '태그 입력',
        en: 'Tag input',
        aka: ['토큰 필드', 'Token field', 'Chips input', '키워드 입력'],
        summary: '글자를 치고 Enter(또는 쉼표)를 누르면 그 글자가 작은 칩(알약)으로 바뀌어 칸 안에 쌓이는 입력칸이에요.',
        when: '관심 분야, 해시태그, 받는 사람 여러 명처럼 짧은 값을 여러 개 받을 때.',
        tip: '칩마다 X 단추로 지울 수 있어야 해요. Backspace 로 마지막 칩을 지우게 하면 더 편해요.',
        code: `<div class="tags">
  <span class="chip">디자인 <button aria-label="지우기">×</button></span>
  <input id="tag" placeholder="추가…" />
</div>

tag.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && tag.value.trim()) {
    addChip(tag.value.trim())   // 칩으로 만든다
    tag.value = ''
  }
})`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-lbl">관심 분야</div>
                    <div className="ug-c-tagbox">
                        <span className="ug-c-chip tag">
                            디자인
                            <X size={7} />
                        </span>
                        <span className="ug-c-chip tag">
                            React
                            <X size={7} />
                        </span>
                        <span className="ug-c-tslot">
                            <span className="ug-c-chip tag tnew">
                                지도
                                <X size={7} />
                            </span>
                            <span className="ug-c-ttype">지도</span>
                        </span>
                    </div>
                    <div className="ug-c-lbl">Enter 를 누르면 칩이 돼요</div>
                </div>
            </div>
        ),
    },

    /* ───── 추가: 버튼 · 선택 ───── */
    {
        id: 'split-button',
        group: '버튼 · 선택',
        name: '스플릿 버튼',
        en: 'Split button',
        aka: ['분할 버튼', 'Dropdown button', '버튼 + 화살표', 'Menu button'],
        summary: '버튼이 둘로 나뉜 모양이에요. 왼쪽은 자주 쓰는 기본 동작, 오른쪽 작은 화살표를 누르면 다른 선택지가 펼쳐져요.',
        when: '"저장"이 기본이지만 "다른 이름으로 저장"도 필요할 때처럼, 대표 동작 하나와 비슷한 동작 몇 개를 같이 둘 때.',
        tip: '왼쪽을 누르면 바로 기본 동작이 실행돼야 해요. 화살표 쪽에는 "더 보기" 같은 안내(aria-label)를 달아 주세요.',
        code: `<div class="split">
  <button class="main">저장</button>
  <button class="arrow" aria-haspopup="menu" aria-label="저장 방법 더 보기">▾</button>
  <ul class="menu" role="menu" hidden>
    <li role="menuitem">다른 이름으로 저장</li>
    <li role="menuitem">복사본 저장</li>
  </ul>
</div>

.split { display: inline-flex; position: relative; }
.arrow { border-left: 1px solid rgba(255,255,255,.4); }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-spl">
                    <span className="main">저장</span>
                    <span className="arr">
                        <ChevronDown size={10} />
                    </span>
                </div>
                <div className="ug-c-menu select split">
                    <div className="ug-c-opt">다른 이름으로 저장</div>
                    <div className="ug-c-opt hl">복사본 저장</div>
                    <div className="ug-c-opt">PDF 로 저장</div>
                </div>
                <Cursor from={[140, 108]} to={[120, 20]} to2={[70, 66]} mode="two" />
            </div>
        ),
    },
    {
        id: 'button-group',
        group: '버튼 · 선택',
        name: '버튼 그룹 · 툴바',
        en: 'Button group / Toolbar',
        aka: ['도구 모음', '서식 툴바', 'Toolbar', 'Button bar'],
        summary: '비슷한 일을 하는 버튼 여러 개를 한 줄로 딱 붙여 묶은 것이에요. 글쓰기 도구의 굵게·기울임 줄이 대표적이에요.',
        when: '서로 관련 있는 동작을 모아 둘 때. 묶어 두면 "한 가족"이라는 게 보여서 찾기 쉬워요.',
        tip: '아이콘만 있는 버튼은 글자 설명(툴팁·aria-label)을 꼭 달아 주세요. 세그먼트 컨트롤과 달리 여러 개를 동시에 켤 수 있어요.',
        code: `<div class="toolbar" role="toolbar" aria-label="서식">
  <button aria-pressed="true"  aria-label="굵게">B</button>
  <button aria-pressed="false" aria-label="기울임">I</button>
  <button aria-pressed="false" aria-label="밑줄">U</button>
</div>

.toolbar { display: inline-flex; border: 1px solid #ccc; border-radius: 8px; overflow: hidden; }
.toolbar button + button { border-left: 1px solid #ccc; }
.toolbar button[aria-pressed='true'] { background: #e0e7ff; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-tb">
                    <span className="b b1">
                        <Bold size={11} />
                    </span>
                    <span className="b b2">
                        <Italic size={11} />
                    </span>
                    <span className="b">
                        <Underline size={11} />
                    </span>
                </div>
                <div className="ug-c-tbtext">안녕 Hello</div>
                <Cursor from={[140, 108]} to={[40, 34]} to2={[80, 34]} mode="two" />
            </div>
        ),
    },

    /* ───── 추가: 겹쳐 뜨는 것 ───── */
    {
        id: 'context-menu',
        group: '겹쳐 뜨는 것',
        name: '컨텍스트 메뉴',
        en: 'Context menu',
        aka: ['우클릭 메뉴', 'Right-click menu', '바로가기 메뉴', 'Shortcut menu'],
        summary: '마우스 오른쪽 버튼을 누른 바로 그 자리에 뜨는 작은 메뉴예요. 누른 대상에 맞는 동작만 모아서 보여 줘요.',
        when: '파일 목록, 표의 행, 지도 위처럼 대상이 여러 개라 줄마다 단추를 두기 어려울 때. 휴대폰에서는 꾹 누르기로 대신해요.',
        tip: '이 메뉴에만 있는 기능은 만들지 마세요. 우클릭을 모르는 사람도 같은 일을 할 수 있어야 해요. 바깥을 누르거나 Esc 로 닫혀야 해요.',
        code: `el.addEventListener('contextmenu', (e) => {
  e.preventDefault()                        // 브라우저 기본 메뉴를 막는다
  menu.style.left = e.clientX + 'px'        // 누른 자리에
  menu.style.top  = e.clientY + 'px'
  menu.hidden = false
})
document.addEventListener('click', () => (menu.hidden = true))

<ul id="menu" role="menu" hidden>
  <li role="menuitem">복사</li><li role="menuitem">붙여넣기</li>
</ul>`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-ctxbg">
                    <div className="ug-line strong" style={{ width: '55%' }} />
                    <div className="ug-line" style={{ width: '90%' }} />
                    <div className="ug-line" style={{ width: '75%' }} />
                    <div className="ug-line" style={{ width: '85%' }} />
                </div>
                <span className="ug-c-ripple" />
                <div className="ug-c-menu select ctx">
                    <div className="ug-c-opt">복사</div>
                    <div className="ug-c-opt hl">붙여넣기</div>
                    <div className="ug-c-opt del">삭제</div>
                </div>
                <Cursor from={[140, 108]} to={[56, 40]} to2={[66, 64]} mode="two" />
            </div>
        ),
    },

    /* ───── 추가: 보여 주기 ───── */
    {
        id: 'avatar-stack',
        group: '보여 주기',
        name: '아바타 · 아바타 그룹',
        en: 'Avatar / Avatar stack',
        aka: ['프로필 사진', 'Avatar group', '겹친 프로필', 'Facepile'],
        summary: '사람을 동그란 사진이나 이름 첫 글자로 보여 주는 것이에요. 여러 명이면 겹쳐 쌓고, 넘치면 "+3"으로 줄여요.',
        when: '댓글 작성자, 프로젝트 참여자, 공유한 사람 목록. 좁은 자리에 많은 사람을 보여 줄 때 좋아요.',
        tip: '사진이 없으면 이름 첫 글자와 사람마다 다른 배경색으로 채워요. 겹친 아바타는 올리면 펼쳐지거나 눌러서 전체 목록을 보게 하면 좋아요.',
        code: `<div class="avatars">
  <span class="av">김</span>
  <span class="av">이</span>
  <span class="av">박</span>
  <span class="av more">+3</span>
</div>

.avatars { display: flex; }
.av { width: 28px; height: 28px; border-radius: 50%; border: 2px solid #fff; }
.av + .av { margin-left: -9px; }        /* 겹치기 */
.avatars:hover .av + .av { margin-left: 2px; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-lbl">프로젝트 팀</div>
                    <div className="ug-c-avs">
                        <span className="ug-c-av ug-bg-peach">김</span>
                        <span className="ug-c-av ug-bg-blue">이</span>
                        <span className="ug-c-av ug-bg-green">박</span>
                        <span className="ug-c-av ug-bg-lavender">최</span>
                        <span className="ug-c-av more">+3</span>
                    </div>
                    <div className="ug-c-lbl">올리면 펼쳐져요</div>
                </div>
                <Cursor from={[140, 108]} to={[56, 46]} mode="hover" />
            </div>
        ),
    },
    {
        id: 'kbd',
        group: '보여 주기',
        name: '단축키 표시',
        en: 'Keyboard key (kbd)',
        aka: ['키캡', 'Keycap', 'Shortcut hint', '키보드 표시'],
        summary: '"Ctrl + S"처럼 키보드 단축키를 진짜 키 모양으로 보여 주는 작은 표시예요. 눌리는 것처럼 움직이면 더 알기 쉬워요.',
        when: '메뉴 항목 옆, 도움말, 툴팁에서 "이렇게 누르면 더 빨라요" 하고 알려 줄 때.',
        tip: 'HTML 에는 이 일을 위한 <kbd> 태그가 있어요. Mac 은 Ctrl 대신 ⌘ 를 쓰니 사용자의 컴퓨터에 맞춰 보여 주면 친절해요.',
        code: `<p>저장하려면 <kbd>Ctrl</kbd> + <kbd>S</kbd> 를 누르세요.</p>

kbd {
  display: inline-grid; place-items: center;
  min-width: 22px; height: 20px; padding: 0 6px;
  border: 1px solid #c9d0d9;
  border-bottom-width: 3px;          /* 두툼한 키 아랫면 */
  border-radius: 5px;
  background: #f3f5f8;
  font: 12px ui-monospace, monospace;
}`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad kbdpad">
                    <div className="ug-c-lbl">저장하기</div>
                    <div className="ug-c-keys">
                        <kbd className="ug-c-kbd k1">Ctrl</kbd>
                        <span>+</span>
                        <kbd className="ug-c-kbd k2">S</kbd>
                    </div>
                    <div className="ug-c-ksaved">
                        <Check size={9} /> 저장됐어요
                    </div>
                    <div className="ug-c-keys small">
                        <kbd className="ug-c-kbd">Ctrl</kbd>
                        <span>+</span>
                        <kbd className="ug-c-kbd">Z</kbd>
                        <em>되돌리기</em>
                    </div>
                </div>
            </div>
        ),
    },

    /* ───── 추가 2차: 입력 ───── */
    {
        id: 'textarea-autosize',
        group: '입력',
        name: '늘어나는 글상자',
        en: 'Auto-resize textarea',
        aka: ['오토 리사이즈 텍스트에어리어', 'Growing textarea', '자동 높이 입력칸', 'Autosize'],
        summary: '글을 쓰는 만큼 칸이 저절로 길어지는 여러 줄 입력칸이에요. 스크롤 막대가 생기지 않아서 쓴 글이 한눈에 보여요.',
        when: '댓글, 채팅 메시지, 메모처럼 길이를 미리 알 수 없는 글을 받을 때. 너무 길어지면 최대 높이를 정해 두고 그 뒤부터 스크롤해요.',
        tip: '최대 높이(max-height)를 꼭 정해 두세요. 아무 제한이 없으면 글이 길 때 화면 전체를 밀어 버려요.',
        code: `<textarea id="memo" rows="1"></textarea>

textarea { resize: none; overflow: hidden; }

const el = document.getElementById('memo')
el.addEventListener('input', () => {
  el.style.height = 'auto'                  // 먼저 줄였다가
  el.style.height = el.scrollHeight + 'px'  // 글 높이만큼 늘린다
})

/* 요즘 브라우저는 CSS 한 줄로도 돼요 */
textarea { field-sizing: content; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-lbl">메모</div>
                    <div className="ug-c-ta-box">
                        <div className="ug-line strong" style={{ width: '92%' }} />
                        <div className="ug-line ug-c-ta-l2" style={{ width: '80%' }} />
                        <div className="ug-line ug-c-ta-l3" style={{ width: '50%' }} />
                    </div>
                    <div className="ug-c-lbl">줄이 늘면 칸도 늘어나요</div>
                </div>
            </div>
        ),
    },
    {
        id: 'password-toggle',
        group: '입력',
        name: '비밀번호 보기 단추',
        en: 'Password visibility toggle',
        aka: ['눈 아이콘', 'Show password', 'Reveal password', '비밀번호 표시 토글'],
        summary: '비밀번호 칸 끝에 달린 눈 모양 단추예요. 누르면 점(••••)으로 가려진 글자가 보이고, 다시 누르면 가려져요.',
        when: '로그인, 회원가입처럼 비밀번호를 직접 치는 칸. 휴대폰에서는 오타가 잦아서 특히 도움이 돼요.',
        tip: '눈 단추에 "비밀번호 보기" 같은 이름(aria-label)을 붙여 주세요. 글자 대신 아이콘만 있어서 화면 낭독기가 알 수 없어요.',
        code: `<div class="pw">
  <input id="pw" type="password" />
  <button type="button" aria-label="비밀번호 보기">눈</button>
</div>

const input = document.getElementById('pw')
button.addEventListener('click', () => {
  // password ↔ text 로 바꾸면 글자가 보였다 가려졌다 한다
  input.type = input.type === 'password' ? 'text' : 'password'
})`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-lbl">비밀번호</div>
                    <div className="ug-c-pw-box">
                        <span className="ug-c-pw-text">
                            <span className="ug-c-pw-dots">••••••</span>
                            <span className="ug-c-pw-plain">gtp1234</span>
                        </span>
                        <span className="ug-c-pw-eye">
                            <span className="ug-c-pw-on">
                                <Eye size={12} />
                            </span>
                            <span className="ug-c-pw-off">
                                <EyeOff size={12} />
                            </span>
                        </span>
                    </div>
                </div>
                <Cursor from={[140, 108]} to={[144, 34]} />
            </div>
        ),
    },
    {
        id: 'otp-input',
        group: '입력',
        name: '인증번호 칸',
        en: 'OTP input',
        aka: ['OTP 입력', '인증 코드 입력', 'PIN input', '숫자 칸 나누기'],
        summary: '문자로 받은 인증번호를 한 글자씩 칸을 나눠 넣는 입력이에요. 한 칸을 채우면 다음 칸으로 저절로 넘어가요.',
        when: '휴대폰 인증, 2단계 인증, 결제 비밀번호처럼 정해진 자릿수의 숫자를 받을 때.',
        tip: '붙여넣기를 하면 여러 칸에 나눠 채워 주세요. 문자로 받은 번호를 복사해 오는 사람이 많아요.',
        code: `<div class="otp">
  <input maxlength="1" inputmode="numeric" />
  <input maxlength="1" inputmode="numeric" />
  <input maxlength="1" inputmode="numeric" />
  <input maxlength="1" inputmode="numeric" />
</div>

const boxes = document.querySelectorAll('.otp input')
boxes.forEach((box, i) => {
  box.addEventListener('input', () => {
    if (box.value && boxes[i + 1]) boxes[i + 1].focus()   // 다음 칸으로
  })
})`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad ug-c-otp-pad">
                    <div className="ug-c-lbl">인증번호 4자리</div>
                    <div className="ug-c-otp-row">
                        <span className="ug-c-otp-box">
                            <b className="ug-c-otp-d1">4</b>
                        </span>
                        <span className="ug-c-otp-box">
                            <b className="ug-c-otp-d2">8</b>
                        </span>
                        <span className="ug-c-otp-box">
                            <b className="ug-c-otp-d3">2</b>
                        </span>
                        <span className="ug-c-otp-box">
                            <b className="ug-c-otp-d4">9</b>
                        </span>
                    </div>
                    <div className="ug-c-lbl">한 칸에 한 글자씩</div>
                </div>
            </div>
        ),
    },
    {
        id: 'range-slider',
        group: '입력',
        name: '범위 슬라이더',
        en: 'Range slider',
        aka: ['손잡이 두 개 슬라이더', 'Dual-handle slider', 'Min-max slider', '구간 선택'],
        summary: '손잡이가 두 개라서 "여기부터 여기까지" 하고 범위를 고르는 슬라이더예요. 두 손잡이 사이가 색으로 채워져요.',
        when: '가격대, 나이, 날짜 범위처럼 최소와 최대를 함께 정할 때.',
        tip: '두 손잡이가 서로 지나치지 못하게 막아 주세요. 그리고 숫자를 직접 적는 칸도 함께 두면 정확하게 고를 수 있어요.',
        code: `<input type="range" id="min" min="0" max="100" value="20" />
<input type="range" id="max" min="0" max="100" value="80" />

min.addEventListener('input', () => {
  // 최소가 최대를 넘지 못하게
  if (+min.value > +max.value) min.value = max.value
})
max.addEventListener('input', () => {
  if (+max.value < +min.value) max.value = min.value
})`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-lbl">가격 범위</div>
                    <div className="ug-c-rg-wrap">
                        <div className="ug-c-rg-track" />
                        <div className="ug-c-rg-fill" />
                        <span className="ug-c-rg-h ug-c-rg-h1" />
                        <span className="ug-c-rg-h ug-c-rg-h2" />
                    </div>
                    <div className="ug-c-lbl">두 손잡이를 따로 움직여요</div>
                </div>
            </div>
        ),
    },
    {
        id: 'search-field',
        group: '입력',
        name: '검색창',
        en: 'Search field',
        aka: ['서치 바', 'Search bar', '검색 입력', 'Search input'],
        summary: '왼쪽에 돋보기가 있고, 글을 쓰면 오른쪽에 지우기(X) 단추가 나타나는 검색 전용 입력칸이에요.',
        when: '목록이나 사이트 안에서 원하는 것을 찾을 때. 맨 위나 머리줄에 두는 경우가 많아요.',
        tip: 'Enter 를 눌러 찾을 수 있어야 해요. 그리고 X 단추를 누르면 글을 지우고 칸에 다시 커서를 돌려주면 편해요.',
        code: `<form role="search">
  <input type="search" placeholder="검색" />
  <button type="reset" aria-label="지우기">X</button>
</form>

/* type="search" 는 브라우저가 지우기 단추를 알아서 달아 주기도 해요 */
input[type='search'] { padding-left: 28px; border-radius: 999px; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-lbl">찾아보기</div>
                    <div className="ug-c-sf-box">
                        <Search size={11} />
                        <span className="ug-c-sf-text">
                            <Typed text="바람길" width={24} />
                        </span>
                        <span className="ug-c-sf-x">
                            <X size={8} />
                        </span>
                    </div>
                    <div className="ug-c-sf-lines">
                        <div className="ug-line" style={{ width: '80%' }} />
                        <div className="ug-line" style={{ width: '60%' }} />
                    </div>
                </div>
            </div>
        ),
    },

    /* ───── 추가 2차: 버튼 · 선택 ───── */
    {
        id: 'radio-card',
        group: '버튼 · 선택',
        name: '선택 카드',
        en: 'Radio card',
        aka: ['카드형 라디오', 'Selectable card', 'Option card', '요금제 선택 카드'],
        summary: '동그라미 대신 큼직한 카드를 눌러서 하나를 고르는 방식이에요. 고른 카드는 테두리 색이 바뀌어요.',
        when: '요금제, 배송 방법처럼 선택지마다 설명이 붙어서 작은 동그라미로는 부족할 때.',
        tip: '속은 진짜 라디오 입력(input type="radio")으로 만들어야 키보드로도 고를 수 있어요. 카드는 겉모습만 꾸미는 거예요.',
        code: `<label class="card">
  <input type="radio" name="plan" checked />
  <strong>기본</strong> <span>무료</span>
</label>
<label class="card">
  <input type="radio" name="plan" />
  <strong>프로</strong> <span>월 9,000원</span>
</label>

.card:has(input:checked) { border-color: royalblue; background: #eef3ff; }
.card input { position: absolute; opacity: 0; }   /* 진짜 입력은 숨기고 카드로 보여 준다 */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-lbl">요금제</div>
                    <div className="ug-c-rc-row">
                        <div className="ug-c-rc-card ug-c-rc-a">
                            <span className="ug-c-rc-dot" />
                            <span className="ug-title">기본</span>
                            <div className="ug-line" style={{ width: '60%' }} />
                        </div>
                        <div className="ug-c-rc-card ug-c-rc-b">
                            <span className="ug-c-rc-dot" />
                            <span className="ug-title">프로</span>
                            <div className="ug-line" style={{ width: '70%' }} />
                        </div>
                    </div>
                </div>
                <Cursor from={[140, 108]} to={[112, 50]} />
            </div>
        ),
    },
    {
        id: 'dropdown-menu',
        group: '버튼 · 선택',
        name: '메뉴 버튼',
        en: 'Dropdown menu',
        aka: ['드롭다운 메뉴', 'Action menu', 'Menu button', '더보기 메뉴'],
        summary: '버튼을 누르면 그 아래로 할 수 있는 동작 목록이 펼쳐지는 메뉴예요. 하나를 누르면 실행되고 닫혀요.',
        when: '수정·복사·삭제처럼 동작이 여러 개인데 화면에 다 늘어놓기엔 자리가 좁을 때.',
        tip: '값을 고르는 "셀렉트"와 달라요. 셀렉트는 선택한 값이 칸에 남고, 메뉴 버튼은 동작만 실행하고 버튼 글자가 그대로예요.',
        code: `<button aria-haspopup="menu" aria-expanded="false">작업 ▾</button>
<ul role="menu" hidden>
  <li role="menuitem">수정</li>
  <li role="menuitem">저장</li>
  <li role="menuitem">삭제</li>
</ul>

btn.addEventListener('click', () => {
  menu.hidden = !menu.hidden
  btn.setAttribute('aria-expanded', String(!menu.hidden))
})`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-dm-btn">
                        작업 <ChevronDown size={9} />
                    </div>
                    <div className="ug-c-dm-panel">
                        <div className="ug-c-dm-item">
                            <Pencil size={8} /> 수정
                        </div>
                        <div className="ug-c-dm-item">
                            <Download size={8} /> 저장
                        </div>
                        <div className="ug-c-dm-item del">
                            <Trash2 size={8} /> 삭제
                        </div>
                    </div>
                </div>
                <Cursor from={[140, 108]} to={[30, 18]} />
            </div>
        ),
    },
    {
        id: 'copy-button',
        group: '버튼 · 선택',
        name: '복사 버튼',
        en: 'Copy button',
        aka: ['클립보드 복사', 'Copy to clipboard', '복사하기', 'Copy code'],
        summary: '누르면 글을 복사해 주는 작은 버튼이에요. 복사가 끝나면 아이콘이 체크로 바뀌어서 "됐다!" 하고 알려 줘요.',
        when: '코드, 주소(URL), 인증 코드처럼 사용자가 그대로 가져가야 하는 글 옆에.',
        tip: '체크 표시는 1~2초만 보여 주고 원래대로 돌려놓으세요. 그래야 또 눌러도 되는 버튼이란 걸 알 수 있어요.',
        code: `<code id="cmd">npm install gtp</code>
<button id="copy">복사</button>

copy.addEventListener('click', async () => {
  await navigator.clipboard.writeText(cmd.textContent)
  copy.textContent = '복사됨'                         // 체크로 바꾸고
  setTimeout(() => (copy.textContent = '복사'), 1500) // 잠시 뒤 되돌린다
})`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-lbl">설치 명령</div>
                    <div className="ug-c-cp-row">
                        <span className="ug-c-cp-code">npm i gtp</span>
                        <span className="ug-c-cp-btn">
                            <span className="ug-c-cp-a">
                                <Copy size={9} /> 복사
                            </span>
                            <span className="ug-c-cp-b">
                                <Check size={9} /> 복사됨
                            </span>
                        </span>
                    </div>
                </div>
                <Cursor from={[140, 108]} to={[118, 36]} />
            </div>
        ),
    },
    {
        id: 'toggle-button',
        group: '버튼 · 선택',
        name: '토글 버튼',
        en: 'Toggle button',
        aka: ['눌림 유지 버튼', 'Pressed button', 'Like button', 'aria-pressed'],
        summary: '한 번 누르면 눌린 채로 남고, 다시 누르면 풀리는 버튼이에요. 좋아요·북마크처럼 켜짐과 꺼짐이 있어요.',
        when: '좋아요, 즐겨찾기, 알림 받기처럼 "내가 지금 켜 놨는지"를 보여 줘야 할 때.',
        tip: '색만 바꾸지 말고 아이콘 모양(빈 하트 → 꽉 찬 하트)도 바꾸세요. 그리고 aria-pressed 로 켜짐 여부를 알려 주세요.',
        code: `<button id="like" aria-pressed="false">좋아요</button>

like.addEventListener('click', () => {
  const on = like.getAttribute('aria-pressed') === 'true'
  like.setAttribute('aria-pressed', String(!on))   // 켜짐 ↔ 꺼짐
})

button[aria-pressed='true'] { background: royalblue; color: #fff; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad ug-c-tg-pad">
                    <div className="ug-c-tg-btn">
                        <Heart size={11} /> 좋아요
                    </div>
                    <div className="ug-c-tg-cap">
                        <span className="ug-c-tg-c1">꺼짐 (누르기 전)</span>
                        <span className="ug-c-tg-c2">켜짐 (눌린 채 유지)</span>
                    </div>
                </div>
                <Cursor from={[140, 108]} to={[88, 56]} />
            </div>
        ),
    },

    /* ───── 추가 2차: 겹쳐 뜨는 것 ───── */
    {
        id: 'lightbox',
        group: '겹쳐 뜨는 것',
        name: '라이트박스',
        en: 'Lightbox',
        aka: ['사진 크게 보기', 'Image viewer', 'Photo overlay', '이미지 확대 창'],
        summary: '작은 사진을 누르면 뒤를 어둡게 하고 그 위에 사진을 크게 띄워 보여 주는 창이에요. 닫으면 원래 목록으로 돌아가요.',
        when: '갤러리, 상품 사진, 게시글 첨부 이미지처럼 작은 그림을 자세히 보게 해 주고 싶을 때.',
        tip: 'X 단추뿐 아니라 어두운 바깥 누르기와 Esc 로도 닫히게 하세요. 사진이 여러 장이면 좌우 화살표 키로 넘기게 하면 좋아요.',
        code: `<img class="thumb" src="a-small.jpg" data-full="a-big.jpg" />

<div id="lb" hidden>
  <img id="lb-img" />
  <button aria-label="닫기">X</button>
</div>

thumb.addEventListener('click', () => {
  lbImg.src = thumb.dataset.full
  lb.hidden = false
})
lb.addEventListener('click', () => (lb.hidden = true))`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-c-lb-thumbs">
                        <span className="ug-c-lb-th ug-bg-peach" />
                        <span className="ug-c-lb-th ug-bg-blue" />
                        <span className="ug-c-lb-th ug-bg-green" />
                    </div>
                    <div className="ug-line" style={{ width: '70%' }} />
                    <div className="ug-line" style={{ width: '50%' }} />
                </div>
                <div className="ug-c-lb-dim" />
                <div className="ug-c-lb-big ug-bg-peach">
                    <span className="ug-c-lb-sun" />
                </div>
                <span className="ug-c-lb-close">
                    <X size={9} />
                </span>
                <Cursor from={[140, 108]} to={[24, 22]} />
            </div>
        ),
    },
    {
        id: 'notification-center',
        group: '겹쳐 뜨는 것',
        name: '알림 센터',
        en: 'Notification center',
        aka: ['알림 목록', 'Notification panel', '종 모양 알림', 'Inbox dropdown'],
        summary: '종 모양 아이콘을 누르면 받은 알림이 목록으로 펼쳐지는 작은 창이에요. 안 읽은 알림은 빨간 점으로 알려 줘요.',
        when: '댓글, 승인, 공지처럼 사용자가 놓치면 안 되는 소식을 모아서 보여 줄 때.',
        tip: '토스트는 잠깐 떴다 사라지지만 알림 센터는 남아요. 나중에 다시 볼 수 있는 소식만 여기에 모으세요.',
        code: `<button aria-label="알림 3개">종 <i class="dot"></i></button>
<section id="inbox" hidden>
  <h3>알림</h3>
  <ul>
    <li>새 댓글이 달렸어요</li>
    <li>승인이 완료됐어요</li>
  </ul>
</section>

bell.addEventListener('click', () => (inbox.hidden = !inbox.hidden))`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad">
                    <div className="ug-line strong" style={{ width: '30%' }} />
                </div>
                <span className="ug-c-nc-bell">
                    <Bell size={11} />
                    <i className="ug-c-nc-dot" />
                </span>
                <div className="ug-c-nc-panel">
                    <div className="ug-title">알림</div>
                    <div className="ug-c-nc-item">
                        <i className="ug-c-nc-new" />
                        <span>새 댓글</span>
                    </div>
                    <div className="ug-c-nc-item">
                        <i className="ug-c-nc-new" />
                        <span>승인 완료</span>
                    </div>
                    <div className="ug-c-nc-item old">
                        <i />
                        <span>공지 안내</span>
                    </div>
                </div>
                <Cursor from={[140, 108]} to={[142, 20]} />
            </div>
        ),
    },

    /* ───── 추가 2차: 보여 주기 ───── */
    {
        id: 'card',
        group: '보여 주기',
        name: '카드',
        en: 'Card',
        aka: ['카드 UI', 'Card component', '콘텐츠 카드', 'Tile'],
        summary: '사진, 제목, 짧은 설명, 단추를 한 장의 종이처럼 묶어서 보여 주는 상자예요. 올리면 살짝 떠올라요.',
        when: '상품 목록, 블로그 글, 팀원 소개처럼 서로 다른 내용을 같은 모양으로 늘어놓을 때.',
        tip: '카드 안에서 누를 곳이 너무 많으면 헷갈려요. 카드 전체를 하나의 링크로 만들거나 단추는 하나만 두세요.',
        code: `<article class="card">
  <img src="trip.jpg" alt="" />
  <h3>여행 코스</h3>
  <p>하루 만에 돌아보는 서울 한 바퀴</p>
  <a href="#">보기</a>
</article>

.card { border: 1px solid #e3e7ec; border-radius: 12px; overflow: hidden; transition: .2s; }
.card:hover { transform: translateY(-3px); box-shadow: 0 8px 20px rgba(0,0,0,.12); }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-cd-card">
                    <div className="ug-c-cd-img ug-bg-sky">
                        <span className="ug-c-cd-sun" />
                    </div>
                    <div className="ug-c-cd-body">
                        <div className="ug-title">여행 코스</div>
                        <div className="ug-line" style={{ width: '90%' }} />
                        <div className="ug-line" style={{ width: '65%' }} />
                        <span className="ug-btn ug-c-cd-btn">보기</span>
                    </div>
                </div>
                <Cursor from={[140, 108]} to={[110, 70]} mode="hover" />
            </div>
        ),
    },
    {
        id: 'carousel',
        group: '보여 주기',
        name: '캐러셀',
        en: 'Carousel',
        aka: ['슬라이드', 'Slider', '이미지 슬라이더', '배너 슬라이드'],
        summary: '여러 장의 그림이나 카드를 옆으로 밀어서 한 장씩 보여 주는 거예요. 아래 점이 지금 몇 번째인지 알려 줘요.',
        when: '메인 배너, 상품 사진, 소개 화면처럼 한 자리에 여러 장을 담고 싶을 때.',
        tip: '저절로 넘어가기만 하면 읽을 시간이 모자라요. 좌우 화살표와 점을 꼭 달고, 마우스를 올리면 멈추게 하세요.',
        code: `<div class="view">
  <div class="track">
    <div class="slide">1</div><div class="slide">2</div><div class="slide">3</div>
  </div>
</div>

.view { overflow: hidden; }
.track { display: flex; transition: transform .4s; }
.slide { flex: none; width: 100%; }

next.onclick = () => (track.style.transform = 'translateX(-100%)')   /* 한 장 옆으로 */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-cs-view">
                    <div className="ug-c-cs-track">
                        <div className="ug-c-cs-slide ug-bg-peach">사진 1</div>
                        <div className="ug-c-cs-slide ug-bg-blue">사진 2</div>
                        <div className="ug-c-cs-slide ug-bg-green">사진 3</div>
                    </div>
                    <span className="ug-c-cs-arrow l">
                        <ChevronLeft size={9} />
                    </span>
                    <span className="ug-c-cs-arrow r">
                        <ChevronRight size={9} />
                    </span>
                </div>
                <div className="ug-c-cs-dots">
                    <i />
                    <i />
                    <i />
                    <b className="ug-c-cs-pill" />
                </div>
            </div>
        ),
    },
    {
        id: 'tree-view',
        group: '보여 주기',
        name: '트리 뷰',
        en: 'Tree view',
        aka: ['폴더 나무', 'Tree', '계층 목록', 'File tree'],
        summary: '폴더 안에 폴더가 들어 있는 모양을 들여쓰기로 보여 주는 목록이에요. 화살표를 누르면 안쪽이 펼쳐지고 접혀요.',
        when: '파일 탐색기, 카테고리, 조직도처럼 "위아래 관계"가 있는 것을 보여 줄 때.',
        tip: '깊이가 너무 깊으면 길을 잃어요. 3~4단계를 넘으면 검색을 같이 달아 주세요.',
        code: `<ul role="tree">
  <li role="treeitem" aria-expanded="true">프로젝트
    <ul role="group">
      <li role="treeitem" aria-expanded="false">문서</li>
      <li role="treeitem">readme</li>
    </ul>
  </li>
</ul>

[aria-expanded='false'] > ul { display: none; }   /* 접힌 폴더는 안쪽을 숨긴다 */
ul ul { padding-left: 14px; }                      /* 들여쓰기 */`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad ug-c-tv-pad">
                    <div className="ug-c-tv-row">
                        <ChevronDown size={9} />
                        <Folder size={10} /> 프로젝트
                    </div>
                    <div className="ug-c-tv-row l1">
                        <span className="ug-c-tv-chev">
                            <ChevronRight size={9} />
                        </span>
                        <Folder size={10} /> 문서
                    </div>
                    <div className="ug-c-tv-group">
                        <div className="ug-c-tv-row l2">
                            <FileIcon size={9} /> 표.xlsx
                        </div>
                        <div className="ug-c-tv-row l2">
                            <FileIcon size={9} /> 글.txt
                        </div>
                    </div>
                    <div className="ug-c-tv-row l1">
                        <span className="ug-c-tv-gap" />
                        <FileIcon size={9} /> readme
                    </div>
                </div>
                <Cursor from={[140, 108]} to={[26, 32]} />
            </div>
        ),
    },
    {
        id: 'timeline',
        group: '보여 주기',
        name: '타임라인',
        en: 'Timeline',
        aka: ['진행 기록', 'Activity feed', '배송 추적', 'History'],
        summary: '일어난 일을 시간 순서대로 세로선 위에 점으로 이어 보여 주는 거예요. 위에서 아래로 읽으면 이야기가 돼요.',
        when: '배송 조회, 주문 진행, 변경 이력, 활동 기록처럼 "언제 무슨 일이 있었는지" 보여 줄 때.',
        tip: '단계 표시(스텝 인디케이터)는 앞으로 할 일을, 타임라인은 이미 일어난 일을 보여 줘요. 최신 것이 위인지 아래인지 한쪽으로 통일하세요.',
        code: `<ol class="timeline">
  <li><b>주문 접수</b><small>10:00</small></li>
  <li><b>배송 중</b><small>14:30</small></li>
  <li><b>도착</b><small>18:10</small></li>
</ol>

.timeline li { position: relative; padding-left: 20px; }
.timeline li::before { content: ''; position: absolute; left: 0; top: 4px;
  width: 8px; height: 8px; border-radius: 50%; background: royalblue; }
.timeline li:not(:last-child)::after { content: ''; position: absolute; left: 3px; top: 14px;
  bottom: -8px; width: 2px; background: #c9d0d9; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad ug-c-tl-pad">
                    <div className="ug-c-tl-item ug-c-tl-1">
                        <i className="ug-c-tl-dot" />
                        <div>
                            <div className="ug-title">주문 접수</div>
                            <div className="ug-line" style={{ width: 34 }} />
                        </div>
                    </div>
                    <div className="ug-c-tl-item ug-c-tl-2">
                        <i className="ug-c-tl-dot" />
                        <div>
                            <div className="ug-title">배송 중</div>
                            <div className="ug-line" style={{ width: 44 }} />
                        </div>
                    </div>
                    <div className="ug-c-tl-item last ug-c-tl-3">
                        <i className="ug-c-tl-dot" />
                        <div>
                            <div className="ug-title">도착</div>
                            <div className="ug-line" style={{ width: 28 }} />
                        </div>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'chat-bubble',
        group: '보여 주기',
        name: '말풍선',
        en: 'Chat bubble',
        aka: ['채팅 말풍선', 'Message bubble', 'Speech bubble', '대화 말풍선'],
        summary: '대화 한 마디를 둥근 풍선에 담아 보여 주는 거예요. 내가 보낸 것은 오른쪽, 받은 것은 왼쪽에 놓아서 구분해요.',
        when: '채팅, 고객 문의, 댓글 대화처럼 두 사람이 주고받는 글을 보여 줄 때.',
        tip: '점 세 개(입력 중 표시)를 보여 주면 상대가 쓰는 중이라는 걸 알 수 있어요. 새 글이 오면 맨 아래로 자동 스크롤해 주세요.',
        code: `<div class="chat">
  <p class="bubble you">점심 뭐 먹을까?</p>
  <p class="bubble me">김치찌개요!</p>
</div>

.chat { display: flex; flex-direction: column; gap: 6px; }
.bubble { max-width: 70%; padding: 8px 12px; border-radius: 14px; }
.you { align-self: flex-start; background: #f3f5f8; border-bottom-left-radius: 3px; }
.me  { align-self: flex-end; background: royalblue; color: #fff; border-bottom-right-radius: 3px; }`,
        preview: (
            <div className="ug-screen">
                <div className="ug-c-pad ug-c-ch-pad">
                    <div className="ug-c-ch-b you ug-c-ch-1">점심 뭐 먹을까?</div>
                    <div className="ug-c-ch-b me ug-c-ch-2">김치찌개요!</div>
                    <div className="ug-c-ch-slot">
                        <div className="ug-c-ch-b you ug-c-ch-3">좋아요, 가요</div>
                        <div className="ug-c-ch-b you ug-c-ch-typing">
                            <i />
                            <i />
                            <i />
                        </div>
                    </div>
                </div>
            </div>
        ),
    },
]
