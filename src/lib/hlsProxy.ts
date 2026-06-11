// ============================================================
// بروكسي HLS — يعمل على الخادم
// ------------------------------------------------------------
// يجلب قوائم التشغيل والمقاطع من المصدر ويعيد توجيهها عبر خادمنا
// لتفادي قيود CORS التي تمنع التشغيل المباشر في المتصفح.
// يُعيد كتابة روابط المقاطع داخل ملف m3u8 لتمرّ هي الأخرى عبر البروكسي.
// ============================================================

import "server-only";

const PROXY_PATH = "/api/iptv/proxy";

// ترميز/فك ترميز الرابط الهدف بصيغة base64url
export function encodeTarget(url: string): string {
  return Buffer.from(url, "utf8").toString("base64url");
}
export function decodeTarget(token: string): string {
  return Buffer.from(token, "base64url").toString("utf8");
}

function toProxy(absoluteUrl: string): string {
  return `${PROXY_PATH}?u=${encodeTarget(absoluteUrl)}`;
}

/** إعادة كتابة روابط المقاطع/القوائم الفرعية داخل ملف m3u8 */
function rewritePlaylist(text: string, baseUrl: string): string {
  return text
    .split("\n")
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return line;

      // أسطر الوسوم: نعيد كتابة سمة URI="..." إن وُجدت (مثل مفاتيح التشفير)
      if (trimmed.startsWith("#")) {
        return line.replace(/URI="([^"]+)"/g, (_m, uri) => {
          const abs = new URL(uri, baseUrl).toString();
          return `URI="${toProxy(abs)}"`;
        });
      }

      // غير ذلك: السطر رابط مقطع أو قائمة فرعية
      const abs = new URL(trimmed, baseUrl).toString();
      return toProxy(abs);
    })
    .join("\n");
}

/**
 * يجلب الرابط الهدف ويعيد استجابة جاهزة للبث:
 * - قوائم m3u8 → تُعاد كتابتها كنص.
 * - المقاطع (ts/مفاتيح) → تُمرَّر كبايتات مباشرة.
 */
export async function proxyResponse(targetUrl: string): Promise<Response> {
  const upstream = await fetch(targetUrl, {
    headers: {
      // بعض خوادم IPTV تتطلّب User-Agent شبيهاً بمشغّل حقيقي
      "User-Agent": "VLC/3.0.20 LibVLC/3.0.20",
    },
    cache: "no-store",
  });

  if (!upstream.ok || !upstream.body) {
    return new Response("upstream error", { status: 502 });
  }

  const ct = upstream.headers.get("content-type") ?? "";
  const isPlaylist = targetUrl.includes(".m3u8") || ct.includes("mpegurl");

  if (isPlaylist) {
    const text = await upstream.text();
    const rewritten = rewritePlaylist(text, targetUrl);
    return new Response(rewritten, {
      headers: {
        "content-type": "application/vnd.apple.mpegurl",
        "cache-control": "no-store",
        "access-control-allow-origin": "*",
      },
    });
  }

  // تمرير المقاطع كما هي (بث مباشر للبايتات)
  return new Response(upstream.body, {
    headers: {
      "content-type": ct || "video/mp2t",
      "cache-control": "no-store",
      "access-control-allow-origin": "*",
    },
  });
}
