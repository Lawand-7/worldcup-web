import SectionTitle from "@/components/ui/SectionTitle";
import StandingsTable from "@/components/stats/StandingsTable";
import { getStandings } from "@/lib/api";

export const metadata = { title: "ترتيب المجموعات" };

// صفحة ترتيب كل المجموعات
export default async function GroupsPage() {
  const standings = await getStandings();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <SectionTitle
        title="ترتيب المجموعات"
        subtitle="يتحدّث الترتيب تلقائياً اعتماداً على نتائج المباريات"
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {standings.map((s) => (
          <StandingsTable key={s.group} standing={s} />
        ))}
      </div>
    </div>
  );
}
