import { NextResponse } from "next/server";
import { getBracket } from "@/lib/api";

// GET /api/bracket — مخطط الأدوار الإقصائية
export async function GET() {
  try {
    const rounds = await getBracket();
    return NextResponse.json({ data: rounds });
  } catch (error) {
    return NextResponse.json(
      { error: "تعذّر جلب المخطط", details: String(error) },
      { status: 500 }
    );
  }
}
