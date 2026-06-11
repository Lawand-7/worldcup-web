"use client";

import { useEffect, useState } from "react";

interface Props {
  /** التاريخ المستهدف بصيغة ISO */
  target: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calc(target: string): TimeLeft {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const UNITS: { key: keyof TimeLeft; label: string }[] = [
  { key: "days", label: "يوم" },
  { key: "hours", label: "ساعة" },
  { key: "minutes", label: "دقيقة" },
  { key: "seconds", label: "ثانية" },
];

// العداد التنازلي — مكوّن عميل لأنه يعتمد على الوقت الحقيقي المتجدد كل ثانية
export default function Countdown({ target }: Props) {
  // نبدأ بـ null لتجنّب اختلاف المخرجات بين الخادم والعميل (Hydration mismatch)
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTime(calc(target));
    const id = setInterval(() => setTime(calc(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <div className="flex items-center justify-center gap-3 sm:gap-4">
      {UNITS.map((u) => (
        <div key={u.key} className="flex flex-col items-center">
          <div className="grid h-16 w-16 sm:h-20 sm:w-20 place-items-center rounded-2xl glass border-white/10 shadow-card">
            <span className="text-2xl sm:text-4xl font-extrabold text-white tabular-nums">
              {time ? String(time[u.key]).padStart(2, "0") : "--"}
            </span>
          </div>
          <span className="mt-2 text-xs font-semibold text-slate-400">{u.label}</span>
        </div>
      ))}
    </div>
  );
}
