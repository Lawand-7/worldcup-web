import Link from "next/link";
import Countdown from "@/components/home/Countdown";
import Badge from "@/components/ui/Badge";

interface Props {
  /** موعد انطلاق البطولة بصيغة ISO */
  start: string;
}

// قسم البطل (Hero) في أعلى الصفحة الرئيسية: عنوان + عداد تنازلي + روابط إجراء
export default function Hero({ start }: Props) {
  return (
    <section className="relative overflow-hidden">
      {/* شبكة الملعب الزخرفية في الخلفية */}
      <div className="absolute inset-0 bg-grid-pitch bg-[size:40px_40px] opacity-40" />
      <div className="absolute inset-0 bg-radial-glow" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <div className="animate-fade-up">
          <Badge variant="gold" className="mb-5">
            🏆 النسخة القادمة · 2026
          </Badge>
          <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight text-white">
            عش حماس <span className="text-gradient">كأس العالم</span>
            <br className="hidden sm:block" /> لحظة بلحظة
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-slate-400 leading-relaxed">
            تابع المباريات المباشرة، النتائج، ترتيب المجموعات، وقائمة الهدافين —
            كل ما تحتاجه عن البطولة في مكان واحد.
          </p>
        </div>

        {/* العداد التنازلي */}
        <div className="mt-12 animate-fade-up [animation-delay:120ms]">
          <p className="mb-5 text-sm font-semibold uppercase tracking-wide text-pitch-400">
            انطلاق البطولة بعد
          </p>
          <Countdown target={start} />
        </div>

        {/* أزرار الإجراء */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 animate-fade-up [animation-delay:240ms]">
          <Link
            href="/fixtures"
            className="rounded-xl bg-pitch-600 px-7 py-3 font-bold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-pitch-500"
          >
            جدول المباريات
          </Link>
          <Link
            href="/stats"
            className="rounded-xl glass px-7 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:border-pitch-500/40"
          >
            مركز الإحصائيات
          </Link>
        </div>
      </div>
    </section>
  );
}
