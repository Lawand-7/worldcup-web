#!/usr/bin/env bash
# ============================================================
# سكربت نشر تلقائي لموقع كأس العالم على خادم Ubuntu
# يُشغّل على الخادم من داخل مجلد المشروع:
#   bash scripts/deploy.sh
# ============================================================
set -euo pipefail

echo "🏆 بدء نشر موقع كأس العالم..."

# ---------- 1) التأكد من Docker ----------
if ! command -v docker >/dev/null 2>&1; then
  echo "📦 تثبيت Docker..."
  curl -fsSL https://get.docker.com | sh
  sudo usermod -aG docker "$USER" || true
  echo "✓ تم تثبيت Docker"
else
  echo "✓ Docker مثبّت مسبقاً"
fi

# ---------- 2) التأكد من docker compose ----------
if ! docker compose version >/dev/null 2>&1; then
  echo "📦 تثبيت إضافة docker compose..."
  sudo apt-get update -y && sudo apt-get install -y docker-compose-plugin
fi

# ---------- 3) التأكد من ملف البيئة ----------
if [ ! -f .env.production ]; then
  echo "⚠️  ملف .env.production غير موجود."
  if [ -f .env.production.example ]; then
    cp .env.production.example .env.production
    echo "→ أنشأتُ .env.production من القالب. عدّله الآن ثم أعد تشغيل السكربت:"
    echo "    nano .env.production"
    exit 1
  else
    echo "✗ القالب .env.production.example مفقود أيضاً." && exit 1
  fi
fi

# ---------- 4) البناء والتشغيل ----------
echo "🔨 بناء وتشغيل الحاوية (قد يأخذ دقائق أول مرة)..."
docker compose up -d --build

# ---------- 5) الحالة ----------
echo ""
echo "✅ تم النشر! الحالة:"
docker compose ps
echo ""
echo "📺 الموقع يعمل على المنفذ 3000."
echo "   - محلياً على الخادم:  http://localhost:3000"
echo "   - تابع السجلّات:       docker compose logs -f"
echo "   - إعادة التشغيل تلقائية مفعّلة (restart: always)."
echo ""
echo "🔐 الخطوة التالية: اربط دومينك عبر Caddy/Nginx لتفعيل HTTPS (راجع DEPLOYMENT.md)."
