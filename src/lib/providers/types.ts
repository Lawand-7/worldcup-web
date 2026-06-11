import type {
  Match,
  GroupStanding,
  PlayerStat,
  MatchDetails,
} from "@/lib/types";

// ============================================================
// الواجهة الموحّدة لأي مزوّد بيانات رياضي.
// أي مزوّد جديد ينفّذ هذه الواجهة فيعمل مع التطبيق دون تغيير.
// ============================================================
export interface SportsProvider {
  /** اسم المزوّد (للتشخيص) */
  name: string;
  getMatches(): Promise<Match[]>;
  getStandings(): Promise<GroupStanding[]>;
  getTopScorers(): Promise<PlayerStat[]>;
  getTopAssists(): Promise<PlayerStat[]>;
  getMatchDetails(id: string): Promise<MatchDetails | null>;
}
