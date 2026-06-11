"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/live", label: "البث المباشر" },
  { href: "/fixtures", label: "المباريات" },
  { href: "/knockout", label: "الأدوار الإقصائية" },
  { href: "/stats", label: "الإحصائيات" },
  { href: "/groups", label: "المجموعات" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass border-b border-white/5">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* الشعار */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-pitch-500 to-gold-500 text-lg shadow-glow">
              ⚽
            </span>
            <span className="text-lg font-extrabold text-white">
              كأس<span className="text-gradient"> العالم</span>
            </span>
          </Link>

          {/* روابط سطح المكتب */}
          <ul className="hidden md:flex items-center gap-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Link
              href="/live"
              className="rounded-lg bg-pitch-600 px-4 py-2 text-sm font-bold text-white shadow-glow transition hover:bg-pitch-500"
            >
              بث مباشر
            </Link>
          </div>

          {/* زر القائمة للجوال */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden grid h-10 w-10 place-items-center rounded-lg text-white hover:bg-white/5"
            aria-label="القائمة"
          >
            <span className="text-xl">{open ? "✕" : "☰"}</span>
          </button>
        </div>

        {/* قائمة الجوال المنسدلة */}
        <div className={cn("md:hidden overflow-hidden transition-all", open ? "max-h-72 pb-4" : "max-h-0")}>
          <ul className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-300 hover:bg-white/5 hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
