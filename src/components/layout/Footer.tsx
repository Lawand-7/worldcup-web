import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/5 bg-ink-800/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-pitch-500 to-gold-500 text-lg">
                ⚽
              </span>
              <span className="text-lg font-extrabold text-white">
                كأس<span className="text-gradient"> العالم</span>
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              مركزك المتكامل لمتابعة كل تفاصيل البطولة لحظة بلحظة: نتائج مباشرة،
              ترتيب، وإحصائيات اللاعبين.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-white mb-3">روابط سريعة</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/fixtures" className="hover:text-pitch-400">المباريات والنتائج</Link></li>
              <li><Link href="/stats" className="hover:text-pitch-400">الهدافون والإحصائيات</Link></li>
              <li><Link href="/groups" className="hover:text-pitch-400">ترتيب المجموعات</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-3">عن المشروع</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              نموذج واجهة احترافي مبني بـ Next.js و Tailwind CSS، جاهز للربط
              بأي API رياضي خارجي لعرض البيانات الحية.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-white/5 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} كأس العالم — جميع الحقوق محفوظة. هذا مشروع تجريبي لأغراض العرض.
        </div>
      </div>
    </footer>
  );
}
