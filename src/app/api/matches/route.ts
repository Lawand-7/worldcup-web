import { NextResponse } from "next/server";
import { getMatches } from "@/lib/api";

// GET /api/matches  — قائمة كل المباريات
// يدعم التصفية: /api/matches?status=live&group=A&stage=group
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const group = searchParams.get("group");
    const stage = searchParams.get("stage");

    let matches = await getMatches();

    if (status) matches = matches.filter((m) => m.status === status);
    if (group) matches = matches.filter((m) => m.group === group);
    if (stage) matches = matches.filter((m) => m.stage === stage);

    return NextResponse.json({ count: matches.length, data: matches });
  } catch (error) {
    return NextResponse.json(
      { error: "تعذّر جلب المباريات", details: String(error) },
      { status: 500 }
    );
  }
}
