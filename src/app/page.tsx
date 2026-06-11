import Hero from "@/components/home/Hero";
import MatchCard from "@/components/matches/MatchCard";
import LiveMatchesGrid from "@/components/matches/LiveMatchesGrid";
import StatLeaders from "@/components/home/StatLeaders";
import StandingsTable from "@/components/stats/StandingsTable";
import SectionTitle from "@/components/ui/SectionTitle";
import Link from "next/link";
import {
  getMatches,
  getStandings,
  getTopScorers,
  getTopAssists,
  getTournamentStart,
} from "@/lib/api";

// الصفحة الرئيسية (Dashboard) — مكوّن خادم يجلب كل البيانات على الخادم
export default async function HomePage() {
  // جلب متوازٍ لكل البيانات لتقليل زمن الاستجابة
  const [matches, standings, scorers, assists, start] = await Promise.all([
    getMatches(),
    getStandings(),
    getTopScorers(),
    getTopAssists(),
    getTournamentStart(),
  ]);

  // المباريات المباشرة والقادمة للعرض في اللوحة
  const live = matches.filter((m) => m.status === "live");
  const upcoming = matches.filter((m) => m.status === "scheduled").slice(0, 3);
  // عند انتهاء البطولة (لا قادمة) نعرض أحدث النتائج بدلاً منها
  const recent = matches.filter((m) => m.status === "finished").slice(-3);
  const secondary = upcoming.length > 0 ? upcoming : recent;
  const secondaryTitle = upcoming.length > 0 ? "مباريات قادمة" : "أحدث النتائج";

  return (
    <>
      <Hero start={start} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20 pb-10">
        {/* ====== المباريات المباشرة (تحديث تلقائي) ====== */}
        {live.length > 0 && (
          <section>
            <SectionTitle title="مباريات اليوم" subtitle="النتائج تتحدّث تلقائياً لحظة بلحظة" />
            <LiveMatchesGrid initial={live} />
          </section>
        )}

        {/* ====== مباريات قادمة / أحدث النتائج ====== */}
        {secondary.length > 0 && (
          <section>
            <SectionTitle
              title={secondaryTitle}
              subtitle="بتوقيتك المحلي تلقائياً"
              action={
                <Link href="/fixtures" className="text-sm font-semibold text-pitch-400 hover:text-pitch-300">
                  عرض الكل ←
                </Link>
              }
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {secondary.map((m) => (
                <MatchCard key={m.id} match={m} />
              ))}
            </div>
          </section>
        )}

        {/* ====== ترتيب المجموعات (معاينة) ====== */}
        <section>
          <SectionTitle
            title="ترتيب المجموعات"
            subtitle="يتحدّث تلقائياً مع نتائج المباريات"
            action={
              <Link href="/groups" className="text-sm font-semibold text-pitch-400 hover:text-pitch-300">
                كل المجموعات ←
              </Link>
            }
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {standings.slice(0, 2).map((s) => (
              <StandingsTable key={s.group} standing={s} />
            ))}
          </div>
        </section>

        {/* ====== مركز الإحصائيات ====== */}
        <section>
          <SectionTitle
            title="مركز الإحصائيات"
            subtitle="أبرز اللاعبين في البطولة"
            action={
              <Link href="/stats" className="text-sm font-semibold text-pitch-400 hover:text-pitch-300">
                التفاصيل ←
              </Link>
            }
          />
          <div className="grid gap-6 md:grid-cols-2">
            <StatLeaders title="قائمة الهدافين" icon="⚽" unit="هدف" players={scorers} />
            <StatLeaders title="صنّاع الأهداف" icon="🎯" unit="تمريرة" players={assists} />
          </div>
        </section>
      </div>
    </>
  );
}
