import { NextResponse } from "next/server";
import { getStandings } from "@/lib/api";

// GET /api/standings — ترتيب المجموعات
// يدعم التصفية حسب المجموعة: /api/standings?group=A
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const group = searchParams.get("group");

    let standings = await getStandings();
    if (group) standings = standings.filter((s) => s.group === group);

    return NextResponse.json({ data: standings });
  } catch (error) {
    return NextResponse.json(
      { error: "تعذّر جلب الترتيب", details: String(error) },
      { status: 500 }
    );
  }
}
