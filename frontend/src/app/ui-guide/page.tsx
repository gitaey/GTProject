import { redirect } from 'next/navigation'

/** /ui-guide 는 첫 묶음(움직임)으로 보낸다 */
export default function UiGuideIndexPage() {
    redirect('/ui-guide/motion')
}
