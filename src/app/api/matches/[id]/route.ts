import { NextResponse } from "next/server";
import { getMatchDetails } from "@/lib/api";

// GET /api/matches/:id — تفاصيل مباراة واحدة (تُستخدم للتحديث المباشر)
export async function GET(_req: Request, { params }: { params: { id: string } }) {
  try {
    const details = await getMatchDetails(params.id);
    if (!details) {
      return NextResponse.json({ error: "المباراة غير موجودة" }, { status: 404 });
    }
    return NextResponse.json({ data: details });
  } catch (error) {
    return NextResponse.json(
      { error: "تعذّر جلب تفاصيل المباراة", details: String(error) },
      { status: 500 }
    );
  }
}
