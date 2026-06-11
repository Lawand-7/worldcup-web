import SectionTitle from "@/components/ui/SectionTitle";
import FixturesBoard from "@/components/matches/FixturesBoard";
import { getMatches } from "@/lib/api";

export const metadata = { title: "المباريات والنتائج" };

// صفحة جدول المباريات والنتائج
export default async function FixturesPage() {
  const matches = await getMatches();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <SectionTitle
        title="المباريات والنتائج"
        subtitle="جميع مباريات البطولة مع إمكانية التصفية حسب الحالة والمجموعة والمنتخب"
      />
      <FixturesBoard matches={matches} />
    </div>
  );
}
