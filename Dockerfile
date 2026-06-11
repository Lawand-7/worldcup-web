# ============================================================
# Dockerfile إنتاجي متعدّد المراحل لموقع كأس العالم (Next.js)
# يُنتج صورة صغيرة تعمل كخادم Node دائم — تدعم البث المتواصل.
# ============================================================

# ---------- 1) الاعتماديات ----------
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci

# ---------- 2) البناء ----------
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# تمرير متغيّرات البيئة وقت البناء (اختياري لتوليد صفحات ببيانات حقيقية)
RUN npm run build

# ---------- 3) التشغيل ----------
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# مستخدم غير جذري للأمان
RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001

# نسخ مخرجات standalone فقط (حجم أصغر)
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

CMD ["node", "server.js"]
