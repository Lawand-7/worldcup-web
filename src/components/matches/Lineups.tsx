import { cn } from "@/lib/utils";
import type { TeamLineup, Team } from "@/lib/types";

const POS_COLOR: Record<string, string> = {
  GK: "bg-gold-500/20 text-gold-400",
  DF: "bg-blue-500/20 text-blue-300",
  MF: "bg-pitch-500/20 text-pitch-400",
  FW: "bg-red-500/20 text-red-300",
};

function TeamColumn({ team, lineup, align }: { team: Team; lineup: TeamLineup; align: "right" | "left" }) {
  return (
    <div>
      <div className={cn("mb-4 flex items-center gap-2", align === "left" && "flex-row-reverse text-left")}>
        <span className="font-bold text-white">{team.name}</span>
        <span className="rounded-md bg-ink-700 px-2 py-0.5 text-xs font-semibold text-slate-300">
          {lineup.formation}
        </span>
      </div>

      <ul className="space-y-1.5">
        {lineup.starters.map((p) => (
          <li
            key={p.number}
            className={cn(
              "flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2",
              align === "left" && "flex-row-reverse"
            )}
          >
            <span className="grid h-6 w-6 place-items-center rounded-md bg-ink-700 text-xs font-bold text-white tabular-nums">
              {p.number}
            </span>
            <span className="flex-1 text-sm font-medium text-white">
              {p.name}
              {p.captain && <span className="mr-1 text-[10px] text-gold-400">(ق)</span>}
            </span>
            <span className={cn("rounded px-1.5 py-0.5 text-[10px] font-bold", POS_COLOR[p.position])}>
              {p.position}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface Props {
  home: Team;
  away: Team;
  lineups: { home: TeamLineup; away: TeamLineup };
}

// التشكيلات الأساسية للفريقين جنباً إلى جنب
export default function Lineups({ home, away, lineups }: Props) {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <TeamColumn team={home} lineup={lineups.home} align="right" />
      <TeamColumn team={away} lineup={lineups.away} align="left" />
    </div>
  );
}
