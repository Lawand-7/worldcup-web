import { cn } from "@/lib/utils";

type Variant = "live" | "scheduled" | "finished" | "gold" | "neutral";

const VARIANTS: Record<Variant, string> = {
  live: "bg-red-500/15 text-red-400 ring-1 ring-red-500/30",
  scheduled: "bg-pitch-500/15 text-pitch-400 ring-1 ring-pitch-500/30",
  finished: "bg-ink-600/60 text-slate-300 ring-1 ring-white/10",
  gold: "bg-gold-500/15 text-gold-400 ring-1 ring-gold-500/30",
  neutral: "bg-white/5 text-slate-300 ring-1 ring-white/10",
};

interface Props {
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
  /** إظهار نقطة نابضة (للحالة المباشرة) */
  pulse?: boolean;
}

export default function Badge({ variant = "neutral", children, className, pulse }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        VARIANTS[variant],
        className
      )}
    >
      {pulse && <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse-live" />}
      {children}
    </span>
  );
}
