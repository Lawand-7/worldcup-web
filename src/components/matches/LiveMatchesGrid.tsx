"use client";

import MatchCard from "@/components/matches/MatchCard";
import { usePolling } from "@/lib/usePolling";
import type { Match } from "@/lib/types";

interface Props {
  /** بيانات أولية من الخادم تُعرض فوراً ثم تُحدّث دورياً */
  initial: Match[];
}

// شبكة المباريات المباشرة — تتحدّث تلقائياً كل 15 ثانية دون إعادة تحميل الصفحة
export default function LiveMatchesGrid({ initial }: Props) {
  const { data, loading } = usePolling<Match[]>("/api/matches?status=live", {
    intervalMs: 15000,
  });

  const matches = data ?? initial;
  if (matches.length === 0) return null;

  return (
    <div>
      <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-red-400">
        <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse-live" />
        مباشر الآن
        {loading && <span className="text-xs text-slate-500">· يُحدّث…</span>}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {matches.map((m) => (
          <MatchCard key={m.id} match={m} />
        ))}
      </div>
    </div>
  );
}
