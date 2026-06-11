import SectionTitle from "@/components/ui/SectionTitle";
import Bracket from "@/components/bracket/Bracket";
import { getBracket } from "@/lib/api";

export const metadata = { title: "الأدوار الإقصائية" };

// صفحة مخطط الأدوار الإقصائية
export default async function KnockoutPage() {
  const rounds = await getBracket();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <SectionTitle
        title="الأدوار الإقصائية"
        subtitle="مسار البطولة من ربع النهائي حتى رفع الكأس — اضغط أي مباراة لعرض تفاصيلها"
      />
      <Bracket rounds={rounds} />
    </div>
  );
}
