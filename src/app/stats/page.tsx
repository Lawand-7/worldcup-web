import SectionTitle from "@/components/ui/SectionTitle";
import StatLeaders from "@/components/home/StatLeaders";
import { getTopScorers, getTopAssists } from "@/lib/api";

export const metadata = { title: "مركز الإحصائيات" };

// صفحة مركز البيانات والإحصائيات
export default async function StatsPage() {
  const [scorers, assists] = await Promise.all([getTopScorers(), getTopAssists()]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <SectionTitle
        title="مركز البيانات والإحصائيات"
        subtitle="قوائم الهدافين وصنّاع الأهداف في البطولة"
      />
      <div className="grid gap-6 md:grid-cols-2">
        <StatLeaders title="قائمة الهدافين" icon="⚽" unit="هدف" players={scorers} />
        <StatLeaders title="صنّاع الأهداف" icon="🎯" unit="تمريرة" players={assists} />
      </div>
    </div>
  );
}
