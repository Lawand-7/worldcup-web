import { NextResponse } from "next/server";
import { getLiveStreams, isXtreamConfigured } from "@/lib/xtream";

// تُنفّذ عند كل طلب (تعتمد على بيئة الخادم وقت التشغيل)
export const dynamic = "force-dynamic";

// GET /api/iptv/streams?category=ID&q=بحث — قنوات فئة معيّنة
export async function GET(request: Request) {
  if (!isXtreamConfigured()) {
    return NextResponse.json({ configured: false, data: [] });
  }
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") ?? undefined;
    const q = searchParams.get("q")?.trim().toLowerCase();

    let streams = await getLiveStreams(category);
    if (q) streams = streams.filter((s) => s.name.toLowerCase().includes(q));

    // حدّ معقول لتفادي قوائم ضخمة
    return NextResponse.json({ configured: true, count: streams.length, data: streams.slice(0, 300) });
  } catch (e) {
    return NextResponse.json({ error: "تعذّر جلب القنوات", details: String(e) }, { status: 500 });
  }
}
