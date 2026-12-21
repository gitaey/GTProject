import 'ol/ol.css'
import { mount } from './home/page'

const key: string | undefined = import.meta.env.VITE_VWORLD_API_KEY || undefined
const root = document.getElementById('app')
if (!root) throw new Error('#app 없음')
mount(root, key)
