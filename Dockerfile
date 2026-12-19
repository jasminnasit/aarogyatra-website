# Stage 1: Build Vite frontend + prerendered routes
FROM node:22-slim AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

# Optional build-time backup form alert env vars (primary storage is SQLite backend)
ARG VITE_GOOGLE_SHEET_URL=""
ARG VITE_FORMSPREE_ENDPOINT=""
ARG VITE_WEB3FORMS_ACCESS_KEY=""
ENV VITE_GOOGLE_SHEET_URL=$VITE_GOOGLE_SHEET_URL
ENV VITE_FORMSPREE_ENDPOINT=$VITE_FORMSPREE_ENDPOINT
ENV VITE_WEB3FORMS_ACCESS_KEY=$VITE_WEB3FORMS_ACCESS_KEY

RUN npm run build

# Stage 2: Production Express + SQLite server
FROM node:22-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3001
ENV DB_PATH=/app/data/aarogyatra.sqlite

COPY package*.json ./
RUN npm ci --omit=dev

COPY --from=builder /app/dist ./dist
COPY server ./server
COPY src/utils/seoData.js ./src/utils/seoData.js
COPY src/data ./src/data
COPY scripts/setup-admin.mjs ./scripts/setup-admin.mjs

RUN mkdir -p /app/data
VOLUME ["/app/data"]
EXPOSE 3001

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3001) + '/api/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "server/index.js"]
