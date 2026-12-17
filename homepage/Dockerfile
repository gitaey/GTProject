# 1) 정적 파일 빌드 — VWorld 키는 빌드 때 번들에 들어간다(브라우저가 타일을 직접 부르므로 어차피 공개되는 값). 저장소엔 넣지 않는다
FROM node:18 AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG VITE_VWORLD_API_KEY=""
ENV VITE_VWORLD_API_KEY=$VITE_VWORLD_API_KEY
RUN npm run build

# 2) nginx로 그대로 내보낸다 — alpine 최신판은 서버(CentOS 7, 커널 3.10)에서 pid 파일 쓰기가 막혀 죽는다(2026-12-17). 서버에서 잘 도는 node:18과 같은 데비안 bookworm 계열을 쓴다
FROM nginx:1.28-bookworm
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
