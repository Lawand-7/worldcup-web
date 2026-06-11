import Link from "next/link";
import Image from "next/image";
import { cn, teamCrest } from "@/lib/utils";
import type { BracketRound, BracketSlot, Team } from "@/lib/types";

function TeamRow({
  team,
  placeholder,
  score,
  winner,
}: {
  team: Team | null;
  placeholder?: string;
  score: number | null;
  winner: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-2 px-3 py-2",
        winner && "bg-pitch-500/10"
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        {team ? (
          <>
            <Image src={teamCrest(team).url} alt={team.name} width={22} height={22}
              className="h-[22px] w-[22px] rounded-full bg-white/5 object-contain ring-1 ring-white/10" unoptimized />
            <span className={cn("truncate text-sm", winner ? "font-bold text-white" : "text-slate-300")}>
              {team.name}
            </span>
          </>
        ) : (
          <span className="truncate text-sm italic text-slate-500">{placeholder ?? "غير محدّد"}</span>
        )}
      </div>
      <span className={cn("shrink-0 text-sm font-bold tabular-nums", winner ? "text-pitch-400" : "text-slate-400")}>
        {score ?? "-"}
      </span>
    </div>
  );
}

function SlotCard({ slot }: { slot: BracketSlot }) {
  const decided = slot.status === "finished" && slot.homeScore !== null && slot.awayScore !== null;
  const homeWins = decided && slot.homeScore! > slot.awayScore!;
  const awayWins = decided && slot.awayScore! > slot.homeScore!;

  const card = (
    <div className="w-60 overflow-hidden rounded-xl glass transition hover:border-pitch-500/40">
      <TeamRow team={slot.home} placeholder={slot.homePlaceholder} score={slot.homeScore} winner={homeWins} />
      <div className="h-px bg-white/10" />
      <TeamRow team={slot.away} placeholder={slot.awayPlaceholder} score={slot.awayScore} winner={awayWins} />
    </div>
  );

  // إن كانت الخانة مرتبطة بمباراة، نجعلها رابطاً لصفحة التفاصيل
  return slot.matchId ? (
    <Link href={`/matches/${slot.matchId}`} className="block">{card}</Link>
  ) : (
    card
  );
}

interface Props {
  rounds: BracketRound[];
}

// مخطط الأدوار الإقصائية — أعمدة لكل دور مع تمرير أفقي على الجوال
export default function Bracket({ rounds }: Props) {
  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex min-w-max gap-6 sm:gap-10">
        {rounds.map((round) => (
          <div key={round.stage} className="flex flex-col">
            <h3 className="mb-4 text-center text-sm font-bold text-pitch-400">{round.title}</h3>
            {/* توزيع الخانات رأسياً بمسافات متساوية تتضاعف كل دور */}
            <div className="flex flex-1 flex-col justify-around gap-6">
              {round.slots.map((slot) => (
                <SlotCard key={slot.id} slot={slot} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
