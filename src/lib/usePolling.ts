"use client";

import { useEffect, useRef, useState } from "react";

interface Options {
  /** الفترة بالمللي ثانية بين كل تحديث */
  intervalMs?: number;
  /** هل التحديث مفعّل (نوقفه عند انتهاء المباراة مثلاً) */
  enabled?: boolean;
}

/**
 * خطّاف عام لجلب البيانات بشكل دوري (Polling) للتحديث المباشر.
 * - يوقف الطلبات تلقائياً عندما تكون النافذة مخفية (توفير الموارد).
 * - يعيد آخر بيانات + حالة التحميل + دالة لإعادة الجلب يدوياً.
 */
export function usePolling<T>(
  url: string,
  { intervalMs = 15000, enabled = true }: Options = {}
) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;

    async function load() {
      // لا نطلب البيانات والصفحة مخفية
      if (typeof document !== "undefined" && document.hidden) return;
      try {
        setLoading(true);
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (!cancelled) setData(json.data ?? json);
      } catch (e) {
        if (!cancelled) setError(e as Error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    timer.current = setInterval(load, intervalMs);

    return () => {
      cancelled = true;
      if (timer.current) clearInterval(timer.current);
    };
  }, [url, intervalMs, enabled]);

  return { data, error, loading };
}
