# 🏆 موقع كأس العالم — World Cup Hub

موقع احترافي، متجاوب، وديناميكي لمتابعة بطولة كأس العالم لكرة القدم،
مبني بـ **Next.js 14 (App Router) + TypeScript + Tailwind CSS**.

---

## ✨ المزايا

- **واجهة عصرية بالوضع المظلم** مع لمسات رياضية (ألوان الملعب الأخضر + ذهبي الكأس).
- **عداد تنازلي** حيّ لانطلاق البطولة.
- **شريط علوي متحرك** (Marquee) للأخبار العاجلة والنتائج المباشرة.
- **جدول المباريات** مع تصفية حسب الحالة/المجموعة/المنتخب + توقيت محلي تلقائي للمستخدم.
- **ترتيب المجموعات** و **قوائم الهدافين وصنّاع الأهداف**.
- **API Routes جاهزة** للربط بأي API رياضي خارجي.
- **متجاوب بالكامل** من الجوال حتى الشاشات الكبيرة.

---

## 🗂️ تنظيم الملفات

```
web2/
├── src/
│   ├── app/                      # توجيه الصفحات (App Router)
│   │   ├── layout.tsx            # القالب العام: الخط، RTL، الـ Navbar/Footer/Ticker
│   │   ├── page.tsx              # الصفحة الرئيسية (Dashboard)
│   │   ├── globals.css           # أنماط Tailwind العامة + مكوّنات CSS مخصّصة
│   │   ├── fixtures/page.tsx     # صفحة المباريات والنتائج
│   │   ├── groups/page.tsx       # صفحة ترتيب المجموعات
│   │   ├── stats/page.tsx        # صفحة الإحصائيات
│   │   └── api/                  # === واجهات برمجة التطبيقات ===
│   │       ├── matches/route.ts  #   GET /api/matches?status=&group=&stage=
│   │       ├── standings/route.ts#   GET /api/standings?group=
│   │       └── stats/route.ts    #   GET /api/stats?type=scorers|assists
│   │
│   ├── components/               # === مكوّنات قابلة لإعادة الاستخدام ===
│   │   ├── layout/               #   Navbar, Footer, LiveTicker
│   │   ├── home/                 #   Hero, Countdown, StatLeaders
│   │   ├── matches/              #   MatchCard, FixturesBoard (التصفية)
│   │   ├── stats/                #   StandingsTable
│   │   └── ui/                   #   عناصر أساسية: Card, Badge, TeamFlag, SectionTitle
│   │
│   ├── lib/                      # === المنطق المشترك ===
│   │   ├── types.ts              #   أنواع TypeScript لكامل التطبيق
│   │   ├── utils.ts              #   دوال مساعدة (الأعلام، التوقيت المحلي…)
│   │   └── api.ts                #   ★ طبقة الوصول للبيانات (Mock ↔ API حقيقي)
│   │
│   └── data/
│       └── mockData.ts           # بيانات تجريبية بنفس بنية الـ API
│
├── tailwind.config.ts            # نظام التصميم (الألوان، الحركات، الظلال)
├── .env.example                  # متغيّرات البيئة لربط الـ API
└── package.json
```

### الفكرة المعمارية الأساسية
كل التطبيق يقرأ البيانات من **`src/lib/api.ts` فقط**. هذا الملف يقرّر —
بناءً على متغيّر البيئة `USE_MOCK_DATA` — هل يجلب من البيانات التجريبية أم
من الـ API الرياضي الحقيقي. **عند الربط الحقيقي تعدّل هذا الملف وحده، دون
لمس أي مكوّن واجهة.**

---

## 🚀 التشغيل

```bash
npm install      # تثبيت الاعتماديات
npm run dev      # تشغيل خادم التطوير على http://localhost:3000
npm run build    # بناء نسخة الإنتاج
npm start        # تشغيل نسخة الإنتاج
```

---

## 🔌 ربط الـ API الرياضي الحقيقي

1. انسخ `.env.example` إلى `.env.local` واملأ المفتاح والرابط.
2. غيّر `USE_MOCK_DATA=false`.
3. في `src/lib/api.ts`، عدّل دوال `providerFetch` لتحويل استجابة المزوّد
   إلى الأنواع المعرّفة في `src/lib/types.ts`.

> مزوّدات شائعة: [API-Football (api-sports.io)](https://www.api-football.com/) ·
> [football-data.org](https://www.football-data.org/)

---

## 🎨 نظام التصميم
الألوان والحركات معرّفة مركزياً في `tailwind.config.ts`:
- `pitch` (أخضر الملعب) · `gold` (ذهبي الكأس) · `ink` (خلفيات داكنة).
- حركات: `marquee` (الشريط)، `pulse-live` (مؤشر المباشر)، `fade-up` (الظهور).
