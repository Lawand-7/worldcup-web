import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Badge from "@/components/ui/Badge";
import MatchDetailTabs from "@/components/matches/MatchDetailTabs";
import LiveScore from "@/components/matches/LiveScore";
import { getMatchDetails } from "@/lib/api";
import { teamCrest, formatLocalKickoff, stageLabel } from "@/lib/utils";

// لا نولّد كل صفحات التفاصيل مسبقاً حتى لا نستهلك حصة الـ API.
// تُبنى الصفحة عند أول زيارة ثم تُخزّن مؤقتاً (ISR).
export const dynamicParams = true;
export async function generateStaticParams() {
  return [];
}
export const revalidate = 30;

export async function generateMetadata({ params }: { params: { id: string } }) {
  const d = await getMatchDetails(params.id);
  if (!d) return { title: "مباراة غير موجودة" };
  return { title: `${d.home.name} ضد ${d.away.name}` };
}

// صفحة تفاصيل المباراة
export default async function MatchPage({ params }: { params: { id: string } }) {
  const details = await getMatchDetails(params.id);
  if (!details) notFound();

  const { home, away, status, homeScore, awayScore, kickoff, venue, city, minute } = details;
  const { date, time } = formatLocalKickoff(kickoff);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
      <Link href="/fixtures" className="mb-6 inline-flex items-center gap-1 text-sm text-slate-400 hover:text-pitch-400">
        ← العودة للمباريات
      </Link>

      {/* بطاقة رأس المباراة */}
      <div className="relative overflow-hidden rounded-3xl glass p-8 text-center">
        <div className="absolute inset-0 bg-radial-glow opacity-60" />
        <div className="relative">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="text-sm font-semibold text-slate-400">
              {stageLabel(details.stage)}
              {details.group && ` · المجموعة ${details.group}`}
            </span>
            {status === "live" && <Badge variant="live" pulse>مباشر {minute ? `'${minute}` : ""}</Badge>}
            {status === "finished" && <Badge variant="finished">انتهت</Badge>}
            {status === "scheduled" && <Badge variant="scheduled">قادمة</Badge>}
          </div>

          <div className="flex items-center justify-between gap-4">
            {/* المضيف */}
            <div className="flex flex-1 flex-col items-center gap-3">
              <Image src={teamCrest(home).url} alt={home.name} width={64} height={64}
                className="h-16 w-16 rounded-full bg-white/5 object-contain ring-1 ring-white/10" unoptimized />
              <span className="text-lg font-bold text-white">{home.name}</span>
            </div>

            {/* النتيجة (تتحدّث مباشرة إن كانت المباراة جارية) */}
            <div className="shrink-0">
              {status === "scheduled" ? (
                <div>
                  <div className="text-3xl font-extrabold text-white tabular-nums">{time}</div>
                  <div className="mt-1 text-xs text-slate-400">{date}</div>
                </div>
              ) : (
                <LiveScore
                  matchId={details.id}
                  initialHome={homeScore ?? 0}
                  initialAway={awayScore ?? 0}
                  initialStatus={status}
                  initialMinute={minute}
                />
              )}
            </div>

            {/* الضيف */}
            <div className="flex flex-1 flex-col items-center gap-3">
              <Image src={teamCrest(away).url} alt={away.name} width={64} height={64}
                className="h-16 w-16 rounded-full bg-white/5 object-contain ring-1 ring-white/10" unoptimized />
              <span className="text-lg font-bold text-white">{away.name}</span>
            </div>
          </div>

          {venue && venue !== "—" && (
            <div className="mt-6 text-sm text-slate-400">
              📍 {venue}{city && city !== "—" ? ` — ${city}` : ""}
            </div>
          )}
        </div>
      </div>

      {/* التبويبات */}
      <div className="mt-8">
        <MatchDetailTabs details={details} />
      </div>
    </div>
  );
}
