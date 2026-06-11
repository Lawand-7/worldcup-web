import { NextResponse } from "next/server";
import { getTopScorers, getTopAssists } from "@/lib/api";

// GET /api/stats — الهدافون وصانعو الأهداف
// /api/stats?type=scorers  أو  /api/stats?type=assists
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");

    if (type === "assists") {
      return NextResponse.json({ data: await getTopAssists() });
    }
    if (type === "scorers") {
      return NextResponse.json({ data: await getTopScorers() });
    }

    // الافتراضي: إرجاع الاثنين معاً
    const [scorers, assists] = await Promise.all([getTopScorers(), getTopAssists()]);
    return NextResponse.json({ data: { scorers, assists } });
  } catch (error) {
    return NextResponse.json(
      { error: "تعذّر جلب الإحصائيات", details: String(error) },
      { status: 500 }
    );
  }
}
