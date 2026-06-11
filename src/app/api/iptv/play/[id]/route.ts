import { streamSourceUrl, isXtreamConfigured } from "@/lib/xtream";
import { proxyResponse } from "@/lib/hlsProxy";

// GET /api/iptv/play/:id — نقطة الدخول لتشغيل قناة.
// تُخفي بيانات الاعتماد في أول وصلة، ثم يتولّى البروكسي بقية المقاطع.
export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (!isXtreamConfigured()) {
    return new Response("IPTV not configured", { status: 503 });
  }
  const id = Number(params.id);
  if (!Number.isFinite(id)) {
    return new Response("invalid id", { status: 400 });
  }
  return proxyResponse(streamSourceUrl(id));
}
