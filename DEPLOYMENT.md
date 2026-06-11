# 🚀 دليل نشر الموقع (يعمل 24/7 دون توقّف)

موقعك جزآن لهما متطلبات مختلفة:

| الجزء | المتطلب |
|------|---------|
| البيانات (مباريات/ترتيب/إحصائيات) | يعمل في أي مكان |
| **البث المباشر (IPTV)** | **يحتاج خادماً دائماً (VPS) — لا يعمل على Vercel/Serverless** |

> ⚠️ **Vercel يقطع أي اتصال بعد 10–60 ثانية**، والبث متواصل بلا نهاية. لذلك
> لتشغيل **الموقع كاملاً دون توقّف** استخدم **VPS** كما في الطريقة الأولى.

---

## ✅ الطريقة الموصى بها: VPS + Docker (تشغيل دائم 24/7)

### المتطلبات
- خادم VPS رخيص (Hetzner / Contabo / DigitalOcean) — 2GB RAM تكفي.
- نظام Ubuntu 22.04 مع Docker.

### الخطوات
```bash
# 1) ثبّت Docker (مرة واحدة)
curl -fsSL https://get.docker.com | sh

# 2) ارفع المشروع للخادم (git clone أو scp)
git clone <مستودعك> worldcup && cd worldcup

# 3) جهّز متغيّرات البيئة
cp .env.production.example .env.production
nano .env.production        # املأ التوكنات وبيانات Xtream

# 4) شغّل (يبني ويعمل في الخلفية مع إعادة تشغيل تلقائية)
docker compose up -d --build

# 5) تحقّق
docker compose ps
docker compose logs -f
```

الموقع يعمل الآن على المنفذ `3000`. خاصية `restart: always` تعيد تشغيله
تلقائياً عند أي تعطّل أو إعادة إقلاع للخادم → **لا يتوقّف**.

### ربط دومين + HTTPS (موصى به)
ضع **Nginx** أو **Caddy** كوسيط عكسي أمام المنفذ 3000. مثال Caddy (HTTPS تلقائي):
```
yourdomain.com {
    reverse_proxy localhost:3000
}
```

---

## 🖥️ بديل بدون Docker: PM2

```bash
npm ci
npm run build
npm i -g pm2
# تشغيل خادم standalone
PORT=3000 pm2 start ".next/standalone/server.js" --name worldcup
pm2 save && pm2 startup    # يبقى يعمل بعد إعادة الإقلاع
```

---

## ☁️ بديل مُدار (أسهل، يدعم البث): Railway / Render

1. اربط مستودع GitHub.
2. النوع: **Web Service** (خادم دائم، ليس Serverless).
3. أضف متغيّرات البيئة من `.env.production.example`.
4. أمر التشغيل: `node .next/standalone/server.js`.

> هذه المنصّات تشغّل خادماً دائماً فيعمل البث (بخلاف Vercel).

---

## 🟢 جزء البيانات فقط على Vercel (آمن قانونياً)

إن أردت نشر **موقع البيانات دون البث** بشكل مجاني وسريع:
1. ارفع المشروع على GitHub ثم استورده في Vercel.
2. أضف متغيّرات البيئة (بدون Xtream).
3. صفحة `/live` ستظهر "لم يُعدّ الاشتراك" — وهذا مقصود (لا بث على Vercel).

---

## 🗄️ إضافة Supabase (قاعدة بيانات)

1. أنشئ مشروعاً على [supabase.com](https://supabase.com) (مجاني).
2. انسخ `Project URL` و`anon key` و`service_role key` إلى `.env.production`.
3. تُستخدم لاحقاً للحسابات/المفضّلة. (التكامل البرمجي يُضاف عند طلبه.)

---

## 🔒 قبل النشر العلني — تذكير
- البث العلني لمحتوى محمي (beIN) **انتهاك لحقوق النشر** وقد يُحظر دومينك واشتراكك.
- اشتراكك يسمح بـ **اتصال واحد فقط** — لا يصلح لجمهور.
- **الموصى به:** ضع البث خلف **تسجيل دخول** (Supabase Auth) لاستخدامك الخاص فقط.
