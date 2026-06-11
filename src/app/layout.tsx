import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LiveTicker from "@/components/layout/LiveTicker";

// خط عربي احترافي عبر next/font (محسّن للأداء، بدون طلبات خارجية وقت التشغيل)
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "كأس العالم | المركز الرسمي للبطولة",
    template: "%s | كأس العالم",
  },
  description:
    "موقع متكامل لمتابعة بطولة كأس العالم لكرة القدم: المباريات المباشرة، النتائج، الترتيب، والهدافون لحظة بلحظة.",
  keywords: ["كأس العالم", "كرة القدم", "نتائج مباشرة", "ترتيب المجموعات", "World Cup"],
};

export const viewport: Viewport = {
  themeColor: "#0a0e14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="min-h-screen flex flex-col font-sans">
        {/* الشريط العلوي المتحرك للأخبار العاجلة والنتائج المباشرة */}
        <LiveTicker />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
