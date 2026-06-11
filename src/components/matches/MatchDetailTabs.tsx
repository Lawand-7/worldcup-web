"use client";

import { useState } from "react";
import MatchTimeline from "@/components/matches/MatchTimeline";
import MatchStats from "@/components/matches/MatchStats";
import Lineups from "@/components/matches/Lineups";
import { cn } from "@/lib/utils";
import type { MatchDetails } from "@/lib/types";

interface Props {
  details: MatchDetails;
}

type Tab = "timeline" | "stats" | "lineups";

// تبويبات تفاصيل المباراة: الأحداث / الإحصائيات / التشكيلات
export default function MatchDetailTabs({ details }: Props) {
  const [tab, setTab] = useState<Tab>("timeline");

  const tabs: { key: Tab; label: string }[] = [
    { key: "timeline", label: "الأحداث" },
    { key: "stats", label: "الإحصائيات" },
    { key: "lineups", label: "التشكيلات" },
  ];

  return (
    <div>
      <div className="mb-6 flex gap-2 rounded-xl glass p-1.5">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              "flex-1 rounded-lg py-2.5 text-sm font-bold transition",
              tab === t.key ? "bg-pitch-600 text-white shadow-glow" : "text-slate-300 hover:text-white"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="animate-fade-up">
        {tab === "timeline" && <MatchTimeline events={details.events} />}
        {tab === "stats" && <MatchStats stats={details.stats} />}
        {tab === "lineups" && (
          <Lineups home={details.home} away={details.away} lineups={details.lineups} />
        )}
      </div>
    </div>
  );
}
