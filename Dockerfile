# API va sayt uchun umumiy obraz (npm workspaces)
FROM node:24-alpine
RUN apk add --no-cache openssl
WORKDIR /app
COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
RUN npm ci
COPY . .
RUN npm run prisma:generate -w api && npm run build -w api
ENV NODE_ENV=production
