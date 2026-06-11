/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // إخراج مستقل (standalone) — حزمة إنتاج خفيفة تعمل بـ "node server.js"
  // مثالية للنشر على VPS/Docker وتشغيل البث المتواصل دون توقّف.
  output: "standalone",
  images: {
    // السماح بجلب أعلام المنتخبات وشعارات من مصادر خارجية موثوقة
    remotePatterns: [
      { protocol: "https", hostname: "flagcdn.com" },
      { protocol: "https", hostname: "media.api-sports.io" },
      { protocol: "https", hostname: "crests.football-data.org" },
    ],
  },
};

export default nextConfig;
