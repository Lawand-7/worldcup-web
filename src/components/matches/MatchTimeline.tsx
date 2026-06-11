import { cn } from "@/lib/utils";
import type { MatchEvent } from "@/lib/types";

const ICONS: Record<MatchEvent["type"], string> = {
  goal: "⚽",
  yellow: "🟨",
  red: "🟥",
  sub: "🔄",
  var: "📺",
};

const LABELS: Record<MatchEvent["type"], string> = {
  goal: "هدف",
  yellow: "بطاقة صفراء",
  red: "بطاقة حمراء",
  sub: "تبديل",
  var: "حكم الفيديو",
};

interface Props {
  events: MatchEvent[];
}

// الخط الزمني لأحداث المباراة — أحداث المضيف على اليمين والضيف على اليسار
export default function MatchTimeline({ events }: Props) {
  if (events.length === 0) {
    return (
      <div className="rounded-2xl glass py-12 text-center text-slate-400">
        لم تبدأ المباراة بعد — لا توجد أحداث.
      </div>
    );
  }

  return (
    <div className="relative">
      {/* الخط المركزي */}
      <div className="absolute right-1/2 top-0 h-full w-px translate-x-1/2 bg-white/10" />

      <ul className="space-y-4">
        {events.map((e) => {
          const isHome = e.side === "home";
          return (
            <li
              key={e.id}
              className={cn("flex items-center gap-3", isHome ? "flex-row" : "flex-row-reverse")}
            >
              {/* بطاقة الحدث */}
              <div className={cn("w-1/2", isHome ? "text-left pl-6" : "text-right pr-6")}>
                <div
                  className={cn(
                    "inline-block glass rounded-xl px-4 py-2",
                    e.type === "goal" && "border-pitch-500/40 shadow-glow"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span>{ICONS[e.type]}</span>
                    <span className="font-bold text-white">{e.player}</span>
                  </div>
                  {e.assist && (
                    <div className="mt-0.5 text-xs text-slate-400">
                      {e.type === "sub" ? "خرج: " : "صناعة: "}
                      {e.assist}
                    </div>
                  )}
                  <div className="mt-0.5 text-[11px] text-slate-500">{LABELS[e.type]}</div>
                </div>
              </div>

              {/* الدقيقة في المنتصف */}
              <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink-700 ring-2 ring-ink-900 text-xs font-bold text-white tabular-nums">
                {e.minute}'
              </span>

              <div className="w-1/2" />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
