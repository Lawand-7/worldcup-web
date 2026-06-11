"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  /** رابط التشغيل عبر البروكسي (مثل /api/iptv/play/123) */
  src: string;
  /** صيغة البث: ts (MPEG-TS) أو m3u8 (HLS) */
  format: "ts" | "m3u8";
  title?: string;
  poster?: string;
}

// مشغّل بث مباشر ذكي: يختار محرّك mpegts.js لصيغة TS أو hls.js لصيغة HLS.
export default function LivePlayer({ src, format, title, poster }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;

    setError(null);
    setLoading(true);

    const onPlaying = () => setLoading(false);
    video.addEventListener("playing", onPlaying);

    let cancelled = false;
    let cleanup = () => {};

    const fail = () => {
      if (cancelled) return;
      setLoading(false);
      setError("تعذّر تشغيل البث. تحقّق من القناة أو الاشتراك.");
    };

    (async () => {
      if (format === "ts") {
        // ---- MPEG-TS عبر mpegts.js (تحميل ديناميكي في المتصفح) ----
        const mpegts = (await import("mpegts.js")).default;
        if (cancelled) return;
        if (!mpegts.isSupported()) {
          setError("متصفحك لا يدعم تشغيل MPEG-TS.");
          setLoading(false);
          return;
        }
        const player = mpegts.createPlayer(
          { type: "mpegts", isLive: true, url: src },
          { liveBufferLatencyChasing: true, lazyLoad: false }
        );
        player.attachMediaElement(video);
        player.load();
        Promise.resolve(player.play()).catch(() => {});
        player.on(mpegts.Events.ERROR, fail);
        cleanup = () => { try { player.destroy(); } catch {} };
      } else {
        // ---- HLS عبر hls.js أو التشغيل الأصلي ----
        const Hls = (await import("hls.js")).default;
        if (cancelled) return;
        if (Hls.isSupported()) {
          const hls = new Hls({ lowLatencyMode: true, enableWorker: true, backBufferLength: 30 });
          hls.loadSource(src);
          hls.attachMedia(video);
          hls.on(Hls.Events.MANIFEST_PARSED, () => video.play().catch(() => {}));
          hls.on(Hls.Events.ERROR, (_e, data) => { if (data.fatal) fail(); });
          cleanup = () => hls.destroy();
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
          video.src = src;
          video.addEventListener("loadedmetadata", () => video.play().catch(() => {}));
        } else {
          setError("متصفحك لا يدعم تشغيل HLS.");
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
      video.removeEventListener("playing", onPlaying);
      cleanup();
    };
  }, [src, format]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black ring-1 ring-white/10">
      <video ref={videoRef} controls playsInline poster={poster} className="h-full w-full" />

      {!loading && !error && (
        <div className="pointer-events-none absolute right-3 top-3 flex items-center gap-1.5 rounded-md bg-red-600/90 px-2 py-1 text-xs font-bold text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse-live" />
          مباشر
        </div>
      )}

      {loading && !error && (
        <div className="absolute inset-0 grid place-items-center bg-black/60">
          <div className="flex flex-col items-center gap-3 text-slate-300">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-pitch-500" />
            <span className="text-sm">جارٍ تحميل البث…</span>
          </div>
        </div>
      )}

      {error && (
        <div className="absolute inset-0 grid place-items-center bg-black/80 p-6 text-center">
          <div>
            <div className="mb-2 text-3xl">📡</div>
            <p className="text-sm text-slate-300">{error}</p>
          </div>
        </div>
      )}

      {title && (
        <div className="pointer-events-none absolute bottom-0 right-0 left-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <span className="font-bold text-white">{title}</span>
        </div>
      )}
    </div>
  );
}
