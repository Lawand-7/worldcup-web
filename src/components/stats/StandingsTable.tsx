import Card from "@/components/ui/Card";
import TeamFlag from "@/components/ui/TeamFlag";
import { cn } from "@/lib/utils";
import type { GroupStanding } from "@/lib/types";

interface Props {
  standing: GroupStanding;
}

// جدول ترتيب مجموعة واحدة — قابل لإعادة الاستخدام في الرئيسية وصفحة المجموعات
export default function StandingsTable({ standing }: Props) {
  return (
    <Card className="overflow-hidden p-0" hover={false}>
      <div className="flex items-center gap-2 border-b border-white/5 bg-ink-700/50 px-5 py-3">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-pitch-600 text-sm font-bold text-white">
          {standing.group}
        </span>
        <h3 className="font-bold text-white">المجموعة {standing.group}</h3>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="text-xs text-slate-400">
            <th className="py-2.5 pr-4 text-right font-semibold">المنتخب</th>
            <th className="px-1 text-center font-semibold">لعب</th>
            <th className="px-1 text-center font-semibold">ف</th>
            <th className="px-1 text-center font-semibold">ت</th>
            <th className="px-1 text-center font-semibold">خ</th>
            <th className="px-1 text-center font-semibold">+/-</th>
            <th className="px-3 text-center font-semibold">نقاط</th>
          </tr>
        </thead>
        <tbody>
          {standing.rows.map((r, i) => (
            <tr
              key={r.team.id}
              className={cn(
                "border-t border-white/5 transition-colors hover:bg-white/5",
                // المركزان الأول والثاني يتأهلان (تمييز أخضر)
                i < 2 && "bg-pitch-500/5"
              )}
            >
              <td className="py-3 pr-4">
                <div className="flex items-center gap-2">
                  <span className="w-4 text-xs text-slate-500">{i + 1}</span>
                  <TeamFlag team={r.team} size={22} />
                </div>
              </td>
              <td className="px-1 text-center text-slate-300 tabular-nums">{r.played}</td>
              <td className="px-1 text-center text-slate-300 tabular-nums">{r.won}</td>
              <td className="px-1 text-center text-slate-300 tabular-nums">{r.drawn}</td>
              <td className="px-1 text-center text-slate-300 tabular-nums">{r.lost}</td>
              <td className="px-1 text-center text-slate-300 tabular-nums">
                {r.goalDiff > 0 ? `+${r.goalDiff}` : r.goalDiff}
              </td>
              <td className="px-3 text-center font-extrabold text-white tabular-nums">{r.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
