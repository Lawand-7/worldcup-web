import { decodeTarget, proxyResponse } from "@/lib/hlsProxy";

// GET /api/iptv/proxy?u=<base64url> — بروكسي المقاطع والقوائم الفرعية.
// تُستدعى تلقائياً من المشغّل لكل مقطع بعد إعادة كتابة القائمة.
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("u");
  if (!token) return new Response("missing target", { status: 400 });

  let target: string;
  try {
    target = decodeTarget(token);
  } catch {
    return new Response("bad target", { status: 400 });
  }

  // قيد أمني: نسمح فقط بروابط http/https
  if (!/^https?:\/\//i.test(target)) {
    return new Response("invalid scheme", { status: 400 });
  }

  return proxyResponse(target);
}
