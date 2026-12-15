import { useCallback } from 'react'
import { getToken } from '@/stores/authStore'

// 다른 화면과 같이 백엔드 주소를 붙인다. 상대 경로(/api/...)는 next.config의 리라이트(→ localhost:8080)를 타는데,
// 운영의 프론트 컨테이너 안에는 8080이 없어 500이 나고 접속 기록이 하나도 남지 않았다.
const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080'

export function useAccessLog() {
    const logAccess = useCallback(async (path: string, pageTitle: string) => {
        const token = getToken()
        if (!token) return

        try {
            await fetch(`${API}/api/access-log`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ path, pageTitle }),
            })
        } catch {
            // 로그 전송 실패는 무시
        }
    }, [])

    return { logAccess }
}
