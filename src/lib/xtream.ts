// ============================================================
// عميل Xtream Codes — يعمل على الخادم فقط (server-only)
// ------------------------------------------------------------
// يقرأ بيانات الاشتراك من متغيّرات البيئة فلا تصل للمتصفح أبداً.
// ⚠️ للاستخدام مع اشتراك أنت مخوّل به قانونياً فقط.
// ============================================================

import "server-only";

const HOST = (process.env.XTREAM_HOST ?? "").replace(/\/+$/, ""); // إزالة / الأخيرة
const USERNAME = process.env.XTREAM_USERNAME ?? "";
const PASSWORD = process.env.XTREAM_PASSWORD ?? "";
// صيغة البث: ts (افتراضي، الأوسع توافقاً) أو m3u8
const OUTPUT = (process.env.XTREAM_OUTPUT ?? "ts").toLowerCase();

/** صيغة البث المستخدمة — يحتاجها المشغّل لاختيار المحرّك الصحيح */
export function streamOutput(): "ts" | "m3u8" {
  return OUTPUT === "m3u8" ? "m3u8" : "ts";
}

/** هل الاشتراك مُهيّأ في البيئة؟ */
export function isXtreamConfigured(): boolean {
  return Boolean(HOST && USERNAME && PASSWORD);
}

// ---------- أنواع استجابة Xtream ----------
export interface XtreamCategory {
  category_id: string;
  category_name: string;
}

export interface XtreamLiveStream {
  stream_id: number;
  name: string;
  stream_icon: string;
  category_id: string;
  epg_channel_id: string | null;
}

// قناة مبسّطة للواجهة (دون كشف أي بيانات حسّاسة)
export interface Channel {
  id: number;
  name: string;
  icon: string;
  categoryId: string;
}

// ---------- بناء الروابط ----------
function apiUrl(params: Record<string, string>): string {
  const qs = new URLSearchParams({
    username: USERNAME,
    password: PASSWORD,
    ...params,
  });
  return `${HOST}/player_api.php?${qs.toString()}`;
}

/**
 * رابط تشغيل القناة. يُمرَّر دائماً عبر بروكسي الخادم
 * لتفادي قيود CORS وإخفاء بيانات الاعتماد عن المتصفح.
 */
export function streamSourceUrl(streamId: number): string {
  return `${HOST}/live/${USERNAME}/${PASSWORD}/${streamId}.${OUTPUT}`;
}

// ---------- جلب البيانات ----------
async function xfetch<T>(url: string, revalidate = 60): Promise<T> {
  const res = await fetch(url, { next: { revalidate } });
  if (!res.ok) throw new Error(`Xtream error ${res.status}`);
  return res.json() as Promise<T>;
}

export async function getLiveCategories(): Promise<XtreamCategory[]> {
  if (!isXtreamConfigured()) return [];
  const data = await xfetch<XtreamCategory[]>(apiUrl({ action: "get_live_categories" }), 300);
  return Array.isArray(data) ? data : [];
}

export async function getLiveStreams(categoryId?: string): Promise<Channel[]> {
  if (!isXtreamConfigured()) return [];
  const params: Record<string, string> = { action: "get_live_streams" };
  if (categoryId) params.category_id = categoryId;
  const data = await xfetch<XtreamLiveStream[]>(apiUrl(params), 120);
  if (!Array.isArray(data)) return [];
  return data.map((s) => ({
    id: s.stream_id,
    name: s.name,
    icon: s.stream_icon,
    categoryId: s.category_id,
  }));
}

/** فلترة الفئات الرياضية (مفيد لعرض قنوات المباريات فقط) */
export function isSportsCategory(name: string): boolean {
  return /sport|sports|football|soccer|bein|ssc|kass|الكأس|رياضة|رياضية|كرة|بي ?ان|بين/i.test(name);
}

/** فلترة فئات كأس العالم تحديداً */
export function isWorldCupCategory(name: string): boolean {
  return /world ?cup|mundial|fifa|max|كأس ?العالم|كاس ?العالم|مونديال|العالم/i.test(name);
}

export const xtreamHost = HOST;
