import { defineConfig } from 'vite'

// 정적 사이트 — dist/를 nginx 컨테이너가 그대로 내보낸다
export default defineConfig({
    build: { outDir: 'dist', assetsInlineLimit: 0 },
    server: { port: 5180 },
})
