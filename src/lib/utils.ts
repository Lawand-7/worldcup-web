// ============================================================
// دوال مساعدة عامة (Utilities)
// ============================================================

/** دمج أصناف Tailwind بشكل شرطي وآمن */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** رابط علم الدولة من flagcdn حسب رمز ISO */
export function flagUrl(code: string, size: "w40" | "w80" | "w160" = "w80"): string {
  return `https://flagcdn.com/${size}/${code.toLowerCase()}.png`;
}

/**
 * الشعار الموحّد للفريق: يستخدم شعار الـ API الرسمي إن وُجد،
 * وإلا يعود لعلم الدولة من flagcdn. هكذا تعمل البيانات الحقيقية
 * والتجريبية معاً دون تغيير في المكوّنات.
 */
export function teamCrest(team: { logo?: string; code: string }): {
  url: string;
  square: boolean;
} {
  if (team.logo) return { url: team.logo, square: true };
  return { url: flagUrl(team.code), square: false };
}

/**
 * تنسيق وقت انطلاق المباراة بتوقيت المستخدم المحلي تلقائياً.
 * يعتمد على Intl الخاص بالمتصفح، فيظهر الوقت الصحيح لكل زائر.
 */
export function formatLocalKickoff(iso: string, locale = "ar"): { date: string; time: string } {
  const d = new Date(iso);
  return {
    date: new Intl.DateTimeFormat(locale, {
      weekday: "short",
      day: "numeric",
      month: "long",
    }).format(d),
    time: new Intl.DateTimeFormat(locale, {
      hour: "2-digit",
      minute: "2-digit",
    }).format(d),
  };
}

const STAGE_LABELS: Record<string, string> = {
  group: "دور المجموعات",
  round32: "دور الـ32",
  round16: "دور الـ16",
  quarter: "ربع النهائي",
  semi: "نصف النهائي",
  third: "تحديد المركز الثالث",
  final: "النهائي",
};

// ترتيب الأدوار الإقصائية لبناء المخطط
export const KNOCKOUT_ORDER: { stage: string; title: string }[] = [
  { stage: "round32", title: "دور الـ32" },
  { stage: "round16", title: "دور الـ16" },
  { stage: "quarter", title: "ربع النهائي" },
  { stage: "semi", title: "نصف النهائي" },
  { stage: "third", title: "المركز الثالث" },
  { stage: "final", title: "النهائي" },
];

export function stageLabel(stage: string): string {
  return STAGE_LABELS[stage] ?? stage;
}
