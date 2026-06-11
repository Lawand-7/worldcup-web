"use client";

import { useMemo, useState } from "react";
import MatchCard from "@/components/matches/MatchCard";
import { cn } from "@/lib/utils";
import type { Match } from "@/lib/types";

interface Props {
  matches: Match[];
}

type StatusFilter = "all" | "live" | "scheduled" | "finished";

// لوحة المباريات مع التصفية (Filter) — مكوّن عميل للتفاعل الفوري
export default function FixturesBoard({ matches }: Props) {
  const [status, setStatus] = useState<StatusFilter>("all");
  const [group, setGroup] = useState<string>("all");
  const [team, setTeam] = useState<string>("");

  // استخراج قوائم المجموعات الفريدة من البيانات
  const groups = useMemo(
    () => Array.from(new Set(matches.map((m) => m.group).filter(Boolean))) as string[],
    [matches]
  );

  // تطبيق كل المرشّحات معاً
  const filtered = useMemo(() => {
    return matches.filter((m) => {
      if (status !== "all" && m.status !== status) return false;
      if (group !== "all" && m.group !== group) return false;
      if (team) {
        const q = team.trim();
        if (!m.home.name.includes(q) && !m.away.name.includes(q)) return false;
      }
      return true;
    });
  }, [matches, status, group, team]);

  const statusTabs: { key: StatusFilter; label: string }[] = [
    { key: "all", label: "الكل" },
    { key: "live", label: "مباشر" },
    { key: "scheduled", label: "قادمة" },
    { key: "finished", label: "منتهية" },
  ];

  return (
    <div>
      {/* أدوات التصفية */}
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* تبويبات الحالة */}
        <div className="flex flex-wrap gap-2">
          {statusTabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setStatus(t.key)}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-semibold transition",
                status === t.key
                  ? "bg-pitch-600 text-white shadow-glow"
                  : "glass text-slate-300 hover:text-white"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          {/* تصفية حسب المجموعة */}
          <select
            value={group}
            onChange={(e) => setGroup(e.target.value)}
            className="rounded-lg glass px-4 py-2 text-sm font-semibold text-white outline-none focus:border-pitch-500/40"
          >
            <option value="all">كل المجموعات</option>
            {groups.map((g) => (
              <option key={g} value={g}>المجموعة {g}</option>
            ))}
          </select>

          {/* البحث عن منتخب */}
          <input
            value={team}
            onChange={(e) => setTeam(e.target.value)}
            placeholder="ابحث عن منتخب…"
            className="rounded-lg glass px-4 py-2 text-sm text-white placeholder:text-slate-500 outline-none focus:border-pitch-500/40"
          />
        </div>
      </div>

      {/* النتائج */}
      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((m) => (
            <MatchCard key={m.id} match={m} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl glass py-16 text-center text-slate-400">
          لا توجد مباريات مطابقة لمعايير التصفية.
        </div>
      )}
    </div>
  );
}
