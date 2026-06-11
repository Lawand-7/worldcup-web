"use client";

import { useCallback, useEffect, useState } from "react";
import LivePlayer from "@/components/player/LivePlayer";
import { cn } from "@/lib/utils";

interface Category {
  category_id: string;
  category_name: string;
}
interface Channel {
  id: number;
  name: string;
  icon: string;
  categoryId: string;
}
type Filter = "worldcup" | "sports" | "all";

// واجهة تصفّح وتشغيل قنوات IPTV (Xtream) مع قائمة مخصّصة لكأس العالم
export default function IptvBrowser() {
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [output, setOutput] = useState<"ts" | "m3u8">("ts");
  const [filter, setFilter] = useState<Filter>("worldcup");
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCat, setActiveCat] = useState<string>("");
  const [channels, setChannels] = useState<Channel[]>([]);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Channel | null>(null);
  const [loading, setLoading] = useState(false);

  // 1) تحميل الفئات حسب الفلتر المختار
  const loadCategories = useCallback((f: Filter) => {
    const param = f === "all" ? "" : `?filter=${f}`;
    fetch(`/api/iptv/categories${param}`)
      .then((r) => r.json())
      .then((j) => {
        setConfigured(j.configured);
        if (j.output) setOutput(j.output);
        setCategories(j.data ?? []);
        setActiveCat(j.data?.[0]?.category_id ?? "");
      })
      .catch(() => setConfigured(false));
  }, []);

  useEffect(() => {
    loadCategories(filter);
  }, [filter, loadCategories]);

  // 2) تحميل قنوات الفئة المختارة
  useEffect(() => {
    if (!activeCat) {
      setChannels([]);
      return;
    }
    setLoading(true);
    fetch(`/api/iptv/streams?category=${activeCat}`)
      .then((r) => r.json())
      .then((j) => setChannels(j.data ?? []))
      .finally(() => setLoading(false));
  }, [activeCat]);

  const filtered = query
    ? channels.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
    : channels;

  // حالة عدم التهيئة
  if (configured === false) {
    return (
      <div className="rounded-2xl glass p-8 text-center">
        <div className="mb-3 text-4xl">⚙️</div>
        <h3 className="mb-2 text-lg font-bold text-white">لم يتم إعداد الاشتراك بعد</h3>
        <p className="mx-auto max-w-lg text-sm leading-relaxed text-slate-400">
          أضف بيانات اشتراك Xtream في ملف{" "}
          <code className="rounded bg-ink-700 px-1.5 py-0.5 text-pitch-400">.env.local</code> ثم أعد التشغيل.
        </p>
      </div>
    );
  }

  const tabs: { key: Filter; label: string }[] = [
    { key: "worldcup", label: "🏆 كأس العالم" },
    { key: "sports", label: "⚽ كل الرياضة" },
    { key: "all", label: "📺 كل القنوات" },
  ];

  return (
    <div className="space-y-5">
      {/* تبويبات الفلتر */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => { setFilter(t.key); setSelected(null); }}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-bold transition",
              filter === t.key ? "bg-pitch-600 text-white shadow-glow" : "glass text-slate-300 hover:text-white"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* المشغّل */}
        <div>
          {selected ? (
            <LivePlayer
              key={selected.id}
              src={`/api/iptv/play/${selected.id}`}
              format={output}
              title={selected.name}
              poster={selected.icon}
            />
          ) : (
            <div className="grid aspect-video w-full place-items-center rounded-2xl glass text-center">
              <div className="text-slate-400">
                <div className="mb-2 text-4xl">📺</div>
                اختر قناة من القائمة لبدء المشاهدة
              </div>
            </div>
          )}
          {selected && <h2 className="mt-4 text-xl font-bold text-white">{selected.name}</h2>}
        </div>

        {/* القنوات */}
        <div className="flex flex-col rounded-2xl glass p-4 lg:max-h-[70vh]">
          {categories.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">لا توجد فئات مطابقة.</p>
          ) : (
            <select
              value={activeCat}
              onChange={(e) => setActiveCat(e.target.value)}
              className="mb-3 rounded-lg bg-ink-700 px-3 py-2 text-sm font-semibold text-white outline-none"
            >
              {categories.map((c) => (
                <option key={c.category_id} value={c.category_id}>{c.category_name}</option>
              ))}
            </select>
          )}

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن قناة…"
            className="mb-3 rounded-lg bg-ink-700 px-3 py-2 text-sm text-white placeholder:text-slate-500 outline-none"
          />

          <div className="flex-1 space-y-1 overflow-y-auto">
            {loading && <p className="py-6 text-center text-sm text-slate-500">جارٍ التحميل…</p>}
            {!loading && filtered.length === 0 && (
              <p className="py-6 text-center text-sm text-slate-500">لا توجد قنوات.</p>
            )}
            {filtered.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelected(c)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg p-2 text-right transition",
                  selected?.id === c.id ? "bg-pitch-600/20 ring-1 ring-pitch-500/40" : "hover:bg-white/5"
                )}
              >
                {c.icon ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.icon} alt="" width={32} height={32}
                    className="h-8 w-8 shrink-0 rounded bg-white/5 object-contain" />
                ) : (
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded bg-ink-700 text-xs">📺</span>
                )}
                <span className="truncate text-sm font-medium text-white">{c.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
