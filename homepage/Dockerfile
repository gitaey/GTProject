# 1) 정적 파일 빌드 — VWorld 키는 빌드 때 번들에 들어간다(브라우저가 타일을 직접 부르므로 어차피 공개되는 값). 저장소엔 넣지 않는다
FROM node:18 AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG VITE_VWORLD_API_KEY=""
ENV VITE_VWORLD_API_KEY=$VITE_VWORLD_API_KEY
RUN npm run build

# 2) nginx로 그대로 내보낸다
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
