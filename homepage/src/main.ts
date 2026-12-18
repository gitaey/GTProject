import 'ol/ol.css'

const key: string | undefined = import.meta.env.VITE_VWORLD_API_KEY || undefined
const root = document.getElementById('app')
if (!root) throw new Error('#app 없음')

// 시안 비교(임시): 주소 끝 ?v=b 면 B안(3차원 디지털 트윈), 아니면 지금 홈페이지(A안).
// 안마다 따로 불러와서 서로의 CSS가 섞이지 않는다
const v = new URLSearchParams(window.location.search).get('v')
// 삼항식 하나로 두 import를 쓰면 빌드가 두 안의 CSS 목록을 하나로 합쳐 B안에 A안 CSS가 붙는다 — if로 따로 쓴다
let page: Promise<typeof import('./a/page')>
if (v === 'b') page = import('./b/page')
else page = import('./a/page')
void page.then(({ mount }) => {
    mount(root, key)
    if (!v) return
    const sw = document.createElement('div')
    sw.setAttribute('style', 'position:fixed;right:16px;bottom:16px;z-index:50;display:flex;gap:4px;padding:4px;background:#fff;border:1px solid #ccc;border-radius:999px;font:600 13px system-ui;box-shadow:0 6px 20px rgba(0,0,0,.25)')
    sw.innerHTML = ['a', 'b']
        .map((x) => `<a href="?v=${x}" style="padding:6px 14px;border-radius:999px;text-decoration:none;${x === (v === 'b' ? 'b' : 'a') ? 'background:#222;color:#fff' : 'color:#222'}">시안 ${x.toUpperCase()}</a>`)
        .join('')
    document.body.appendChild(sw)
})
