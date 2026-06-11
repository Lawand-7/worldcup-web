import type { SportsProvider } from "@/lib/providers/types";
import { footballDataProvider } from "@/lib/providers/footballData";
import { apiFootballProvider } from "@/lib/providers/apiFootball";

// ============================================================
// اختيار المزوّد النشط عبر متغيّر البيئة SPORTS_PROVIDER
//   footballdata → football-data.org (بيانات كأس العالم 2026) [الافتراضي]
//   apifootball  → api-sports.io
// ============================================================
const PROVIDERS: Record<string, SportsProvider> = {
  footballdata: footballDataProvider,
  apifootball: apiFootballProvider,
};

const KEY = (process.env.SPORTS_PROVIDER ?? "footballdata").toLowerCase();

export const provider: SportsProvider = PROVIDERS[KEY] ?? footballDataProvider;
