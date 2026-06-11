import type {
  Match,
  GroupStanding,
  PlayerStat,
  NewsItem,
  MatchDetails,
  BracketRound,
  BracketSlot,
} from "@/lib/types";
import * as mock from "@/data/mockData";
import { provider } from "@/lib/providers";
import { KNOCKOUT_ORDER } from "@/lib/utils";

// ============================================================
// طبقة الوصول للبيانات (Data Access Layer)
// ------------------------------------------------------------
// النقطة الوحيدة التي تتعامل معها الواجهة. تختار بين البيانات
// التجريبية والمزوّد الحقيقي، وتضمن عدم تعطّل الصفحة عند الفشل.
// المزوّد النشط يُحدَّد في src/lib/providers/index.ts.
// ============================================================

const USE_MOCK = process.env.USE_MOCK_DATA !== "false";

/**
 * تنفيذ آمن: عند فشل المزوّد (قيود الخطة، تجاوز الحصة، انقطاع)
 * نعيد قيمة احتياطية ونسجّل الخطأ بدل إسقاط الصفحة بالكامل.
 */
async function safe<T>(fn: () => Promise<T>, fallback: T, label: string): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    console.error(`[api] فشل جلب ${label}:`, e);
    return fallback;
  }
}

// ---------- المباريات ----------
export async function getMatches(): Promise<Match[]> {
  if (USE_MOCK) return mock.matches;
  return safe(() => provider.getMatches(), mock.matches, "المباريات");
}

export async function getLiveMatches(): Promise<Match[]> {
  const all = await getMatches();
  return all.filter((m) => m.status === "live");
}

// ---------- الترتيب ----------
export async function getStandings(): Promise<GroupStanding[]> {
  if (USE_MOCK) return mock.standings;
  return safe(() => provider.getStandings(), mock.standings, "الترتيب");
}

// ---------- الإحصائيات ----------
export async function getTopScorers(): Promise<PlayerStat[]> {
  if (USE_MOCK) return mock.topScorers;
  return safe(() => provider.getTopScorers(), mock.topScorers, "الهدافين");
}

export async function getTopAssists(): Promise<PlayerStat[]> {
  if (USE_MOCK) return mock.topAssists;
  return safe(() => provider.getTopAssists(), mock.topAssists, "صنّاع الأهداف");
}

// ---------- الأخبار / الشريط ----------
export async function getNews(): Promise<NewsItem[]> {
  if (USE_MOCK) return mock.news;
  const all = await getMatches();
  const live = all.filter((m) => m.status === "live");
  if (live.length > 0) {
    return live.map((m) => ({
      id: m.id,
      kind: "breaking" as const,
      text: `${m.home.name} ${m.homeScore ?? 0} - ${m.awayScore ?? 0} ${m.away.name} (${m.minute ?? 0}')`,
    }));
  }
  // احتياطي: أحدث النتائج أو أقرب المباريات القادمة
  const finished = all.filter((m) => m.status === "finished").slice(-5);
  if (finished.length > 0) {
    return finished.map((m) => ({
      id: m.id,
      kind: "news" as const,
      text: `${m.home.name} ${m.homeScore} - ${m.awayScore} ${m.away.name}`,
    }));
  }
  const upcoming = all.filter((m) => m.status === "scheduled").slice(0, 5);
  return upcoming.map((m) => ({
    id: m.id,
    kind: "news" as const,
    text: `قادمة: ${m.home.name} × ${m.away.name}`,
  }));
}

// ---------- تفاصيل مباراة واحدة ----------
export async function getMatchDetails(id: string): Promise<MatchDetails | null> {
  if (USE_MOCK) return mock.matchDetails[id] ?? null;
  return safe(() => provider.getMatchDetails(id), null, `تفاصيل المباراة ${id}`);
}

// ---------- مخطط الأدوار الإقصائية ----------
// يُبنى عموماً من المباريات حسب المرحلة، فيعمل مع أي مزوّد.
export async function getBracket(): Promise<BracketRound[]> {
  if (USE_MOCK) return mock.bracket;
  const matches = await getMatches();

  return KNOCKOUT_ORDER.map(({ stage, title }) => {
    const slots: BracketSlot[] = matches
      .filter((m) => m.stage === stage)
      .sort((a, b) => +new Date(a.kickoff) - +new Date(b.kickoff))
      .map((m, i) => ({
        id: m.id,
        stage: m.stage,
        order: i + 1,
        home: m.home.id === "tbd" ? null : m.home,
        away: m.away.id === "tbd" ? null : m.away,
        homeScore: m.homeScore,
        awayScore: m.awayScore,
        status: m.status,
        kickoff: m.kickoff,
        matchId: m.id,
      }));
    return { stage: stage as BracketRound["stage"], title, slots };
  }).filter((r) => r.slots.length > 0);
}

export const TOURNAMENT_START = mock.TOURNAMENT_START;

/** أقرب مباراة قادمة = موعد انطلاق البطولة (يُستخدم في العداد التنازلي) */
export async function getTournamentStart(): Promise<string> {
  if (USE_MOCK) return mock.TOURNAMENT_START;
  const matches = await getMatches();
  const next = matches
    .filter((m) => m.status === "scheduled")
    .sort((a, b) => +new Date(a.kickoff) - +new Date(b.kickoff))[0];
  return next?.kickoff ?? mock.TOURNAMENT_START;
}
