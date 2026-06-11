"use client";

import { usePolling } from "@/lib/usePolling";
import type { MatchDetails, MatchStatus } from "@/lib/types";

interface Props {
  matchId: string;
  initialHome: number;
  initialAway: number;
  initialStatus: MatchStatus;
  initialMinute?: number;
}

// النتيجة الحيّة — تتحدّث تلقائياً كل 15 ثانية طالما المباراة مباشرة.
export default function LiveScore({
  matchId,
  initialHome,
  initialAway,
  initialStatus,
  initialMinute,
}: Props) {
  const { data } = usePolling<MatchDetails>(`/api/matches/${matchId}`, {
    intervalMs: 15000,
    // نتوقّف عن التحديث عند انتهاء المباراة
    enabled: initialStatus === "live",
  });

  const home = data?.homeScore ?? initialHome;
  const away = data?.awayScore ?? initialAway;
  const status = data?.status ?? initialStatus;
  const minute = data?.minute ?? initialMinute;
  const isLive = status === "live";

  return (
    <div className="text-center">
      <div className="flex items-center gap-3 text-4xl font-extrabold tabular-nums">
        <span className={isLive ? "text-pitch-400" : "text-white"}>{home}</span>
        <span className="text-xl text-slate-600">-</span>
        <span className={isLive ? "text-pitch-400" : "text-white"}>{away}</span>
      </div>
      {isLive && (
        <div className="mt-2 flex items-center justify-center gap-1.5 text-xs font-semibold text-red-400">
          <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse-live" />
          مباشر {minute ? `'${minute}` : ""}
        </div>
      )}
    </div>
  );
}
