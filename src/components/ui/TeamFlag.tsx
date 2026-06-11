import Image from "next/image";
import { teamCrest, cn } from "@/lib/utils";
import type { Team } from "@/lib/types";

interface Props {
  team: Team;
  size?: number;
  showName?: boolean;
  className?: string;
}

// شعار/علم المنتخب + الاسم — مكوّن صغير يُعاد استخدامه في البطاقات والجداول.
// يعرض شعار الـ API الرسمي (مربّع) أو علم الدولة (مستطيل) تلقائياً.
export default function TeamFlag({ team, size = 28, showName = true, className }: Props) {
  const { url, square } = teamCrest(team);
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Image
        src={url}
        alt={team.name}
        width={size}
        height={square ? size : Math.round(size * 0.7)}
        className={cn(
          "object-contain ring-1 ring-white/10",
          square ? "rounded-full bg-white/5" : "rounded-sm"
        )}
        unoptimized
      />
      {showName && <span className="font-semibold text-white">{team.name}</span>}
    </span>
  );
}
