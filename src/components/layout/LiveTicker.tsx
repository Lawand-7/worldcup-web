import { getNews } from "@/lib/api";
import type { NewsItem } from "@/lib/types";

// الشريط العلوي المتحرك (Marquee) — يعرض الأخبار العاجلة والنتائج المباشرة.
// مكوّن خادم (Server Component): يجلب البيانات مباشرة دون JS على العميل.
export default async function LiveTicker() {
  const news = await getNews();
  // نكرّر القائمة مرتين لإنشاء حركة لا نهائية سلسة
  const items = [...news, ...news];

  return (
    <div className="relative flex items-center overflow-hidden bg-ink-800 border-b border-white/5 text-sm">
      {/* الوسم الثابت على اليمين */}
      <div className="z-10 flex items-center gap-2 bg-red-600 px-3 py-1.5 font-bold text-white shadow-lg">
        <span className="h-2 w-2 rounded-full bg-white animate-pulse-live" />
        مباشر
      </div>

      {/* المحتوى المتحرك */}
      <div className="relative flex-1 overflow-hidden">
        <div className="flex w-max animate-marquee pause-on-hover whitespace-nowrap py-1.5">
          {items.map((n: NewsItem, i) => (
            <span key={i} className="mx-6 inline-flex items-center gap-2">
              {n.kind === "breaking" && (
                <span className="rounded bg-gold-500/20 px-1.5 py-0.5 text-[11px] font-bold text-gold-400">
                  عاجل
                </span>
              )}
              <span className="text-slate-300">{n.text}</span>
              <span className="text-pitch-500">●</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
