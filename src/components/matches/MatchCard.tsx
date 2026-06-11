import Link from "next/link";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import TeamFlag from "@/components/ui/TeamFlag";
import type { Match } from "@/lib/types";
import { formatLocalKickoff, stageLabel } from "@/lib/utils";

interface Props {
  match: Match;
}

// بطاقة مباراة قابلة لإعادة الاستخدام: المنتخبات، الأعلام، النتيجة/التوقيت، الملعب
export default function MatchCard({ match }: Props) {
  const { home, away, status, homeScore, awayScore, kickoff, venue, city, minute } = match;
  const { date, time } = formatLocalKickoff(kickoff);

  return (
    <Card as={Link} href={`/matches/${match.id}`} className="block p-5">
      {/* الترويسة: المرحلة + الحالة */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-semibold text-slate-400">
          {stageLabel(match.stage)}
          {match.group && ` · المجموعة ${match.group}`}
        </span>
        {status === "live" && (
          <Badge variant="live" pulse>
            مباشر {minute ? `'${minute}` : ""}
          </Badge>
        )}
        {status === "scheduled" && <Badge variant="scheduled">قادمة</Badge>}
        {status === "finished" && <Badge variant="finished">انتهت</Badge>}
      </div>

      {/* المنتخبات والنتيجة */}
      <div className="flex items-center justify-between gap-3">
        {/* المنتخب المضيف */}
        <div className="flex-1 flex flex-col items-center gap-2 text-center">
          <TeamFlag team={home} size={40} showName={false} />
          <span className="text-sm font-bold text-white">{home.name}</span>
        </div>

        {/* النتيجة أو التوقيت في المنتصف */}
        <div className="shrink-0 px-2 text-center">
          {status === "scheduled" ? (
            <div className="leading-tight">
              <div className="text-2xl font-extrabold text-white tabular-nums">{time}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{date}</div>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-3xl font-extrabold tabular-nums">
              <span className={status === "live" ? "text-pitch-400" : "text-white"}>{homeScore}</span>
              <span className="text-slate-600 text-xl">-</span>
              <span className={status === "live" ? "text-pitch-400" : "text-white"}>{awayScore}</span>
            </div>
          )}
        </div>

        {/* المنتخب الضيف */}
        <div className="flex-1 flex flex-col items-center gap-2 text-center">
          <TeamFlag team={away} size={40} showName={false} />
          <span className="text-sm font-bold text-white">{away.name}</span>
        </div>
      </div>

      {/* التذييل: الملعب (يُعرض فقط عند توفّره) */}
      {venue && venue !== "—" && (
        <div className="mt-4 flex items-center justify-center gap-1.5 border-t border-white/5 pt-3 text-xs text-slate-400">
          <span>📍</span>
          <span>{venue}{city && city !== "—" ? ` — ${city}` : ""}</span>
        </div>
      )}
    </Card>
  );
}
