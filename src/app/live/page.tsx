import SectionTitle from "@/components/ui/SectionTitle";
import IptvBrowser from "@/components/player/IptvBrowser";

export const metadata = { title: "البث المباشر" };

// صفحة البث المباشر (IPTV) — تعمل مع اشتراك Xtream قانوني
export default function LivePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <SectionTitle
        title="البث المباشر"
        subtitle="شاهد القنوات الرياضية مباشرة من اشتراكك"
      />

      {/* تنبيه قانوني */}
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-gold-500/20 bg-gold-500/5 p-4 text-sm text-gold-200/90">
        <span className="text-lg">⚖️</span>
        <p className="leading-relaxed">
          هذا المشغّل أداة عامة تعمل مع اشتراك أنت مخوّل باستخدامه قانونياً فقط.
          أنت وحدك المسؤول عن مشروعية المصدر الذي تربطه.
        </p>
      </div>

      <IptvBrowser />
    </div>
  );
}
