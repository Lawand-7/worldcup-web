import type { StatPair } from "@/lib/types";

interface Props {
  stats: StatPair[];
}

// شريط مقارنة الإحصائيات بين الفريقين (المضيف يمين، الضيف يسار)
export default function MatchStats({ stats }: Props) {
  return (
    <div className="space-y-5">
      {stats.map((s) => {
        const total = s.home + s.away || 1;
        const homePct = (s.home / total) * 100;
        return (
          <div key={s.label}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-bold text-white tabular-nums">
                {s.home}
                {s.isPercent ? "%" : ""}
              </span>
              <span className="text-slate-400">{s.label}</span>
              <span className="font-bold text-white tabular-nums">
                {s.away}
                {s.isPercent ? "%" : ""}
              </span>
            </div>
            {/* الشريط: حصة المضيف (أخضر) مقابل الضيف (ذهبي) */}
            <div className="flex h-2 overflow-hidden rounded-full bg-ink-700">
              <div className="bg-pitch-500" style={{ width: `${homePct}%` }} />
              <div className="bg-gold-500" style={{ width: `${100 - homePct}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
