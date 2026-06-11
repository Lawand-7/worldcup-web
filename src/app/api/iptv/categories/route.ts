import { NextResponse } from "next/server";
import {
  getLiveCategories,
  isSportsCategory,
  isWorldCupCategory,
  isXtreamConfigured,
  streamOutput,
} from "@/lib/xtream";

// تُنفّذ عند كل طلب (تعتمد على بيئة الخادم وقت التشغيل)
export const dynamic = "force-dynamic";

// GET /api/iptv/categories — فئات القنوات
//   ?filter=worldcup → فئات كأس العالم فقط
//   ?filter=sports   → الفئات الرياضية فقط
export async function GET(request: Request) {
  if (!isXtreamConfigured()) {
    return NextResponse.json({ configured: false, output: streamOutput(), data: [] });
  }
  try {
    const filter = new URL(request.url).searchParams.get("filter");
    let cats = await getLiveCategories();
    if (filter === "worldcup") cats = cats.filter((c) => isWorldCupCategory(c.category_name));
    else if (filter === "sports") cats = cats.filter((c) => isSportsCategory(c.category_name));
    return NextResponse.json({ configured: true, output: streamOutput(), data: cats });
  } catch (e) {
    return NextResponse.json({ error: "تعذّر جلب الفئات", details: String(e) }, { status: 500 });
  }
}
