import { cn } from "@/lib/utils";

interface Props {
  title: string;
  subtitle?: string;
  /** نص الزر/الرابط الجانبي اختياري */
  action?: React.ReactNode;
  className?: string;
}

// عنوان قسم موحّد يُستخدم في كل الصفحات
export default function SectionTitle({ title, subtitle, action, className }: Props) {
  return (
    <div className={cn("flex items-end justify-between gap-4 mb-6", className)}>
      <div>
        <div className="flex items-center gap-3">
          <span className="h-7 w-1.5 rounded-full bg-gradient-to-b from-pitch-400 to-gold-400" />
          <h2 className="text-2xl md:text-3xl font-bold text-white">{title}</h2>
        </div>
        {subtitle && <p className="mt-2 text-sm text-slate-400 pr-4">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
