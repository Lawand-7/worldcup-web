import Card from "@/components/ui/Card";
import TeamFlag from "@/components/ui/TeamFlag";
import type { PlayerStat } from "@/lib/types";

interface Props {
  title: string;
  icon: string;
  unit: string;
  players: PlayerStat[];
}

// قائمة متصدّري إحصائية ما (هدافون / صانعو أهداف) — تُعاد استخدامها مرتين
export default function StatLeaders({ title, icon, unit, players }: Props) {
  const max = Math.max(...players.map((p) => p.value), 1);

  return (
    <Card className="p-6">
      <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-white">
        <span className="text-xl">{icon}</span> {title}
      </h3>
      <ol className="space-y-4">
        {players.map((p, i) => (
          <li key={p.id} className="flex items-center gap-3">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-ink-700 text-sm font-bold text-slate-300">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate font-semibold text-white">{p.name}</span>
                <span className="shrink-0 font-extrabold text-gold-400 tabular-nums">
                  {p.value}
                  <span className="mr-1 text-xs font-normal text-slate-500">{unit}</span>
                </span>
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <TeamFlag team={p.team} size={18} showName={false} />
                <span className="text-xs text-slate-400">{p.team.name}</span>
                {/* شريط تقدّم مرئي */}
                <div className="ml-auto h-1.5 w-20 overflow-hidden rounded-full bg-ink-700">
                  <div
                    className="h-full rounded-full bg-gradient-to-l from-pitch-400 to-gold-400"
                    style={{ width: `${(p.value / max) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Card>
  );
}
