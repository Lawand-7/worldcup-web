// ============================================================
// محوّلات (Mappers) لمزوّد API-Football (api-sports.io)
// ------------------------------------------------------------
// تحوّل استجابة المزوّد الخام إلى الأنواع الداخلية للتطبيق.
// المرجع: https://www.api-football.com/documentation-v3
// ============================================================

import type {
  Match, MatchStatus, Stage, Team, StandingRow, GroupStanding, PlayerStat,
  MatchDetails, MatchEvent, MatchEventType, TeamLineup, LineupPlayer, StatPair,
} from "@/lib/types";
import type { SportsProvider } from "@/lib/providers/types";

// ---------- خرائط مساعدة ----------

// تحويل حالة المباراة من رموز API-Football إلى حالتنا الثلاثية
const STATUS_MAP: Record<string, MatchStatus> = {
  NS: "scheduled", TBD: "scheduled",
  "1H": "live", HT: "live", "2H": "live", ET: "live", P: "live", LIVE: "live",
  FT: "finished", AET: "finished", PEN: "finished",
};

// تحويل اسم الدور إلى مرحلتنا
function mapStage(round: string): Stage {
  const r = round.toLowerCase();
  if (r.includes("final") && !r.includes("semi") && !r.includes("quarter")) return "final";
  if (r.includes("semi")) return "semi";
  if (r.includes("quarter")) return "quarter";
  if (r.includes("16") || r.includes("round of 16")) return "round16";
  return "group";
}

// تحويل رمز ISO للدولة — يحتاج جدول مطابقة من اسم المنتخب أو كود الـ API.
// نستخدم أول حرفين كتقريب، ويُفضّل تزويد جدول كامل لاحقاً.
function guessCode(team: { name: string; code?: string | null }): string {
  return (team.code ?? team.name.slice(0, 2)).toLowerCase();
}

// ---------- الأنواع الخام (مبسّطة) ----------
interface RawTeam {
  id: number;
  name: string;
  code?: string | null;
  logo?: string;
}
interface RawFixture {
  fixture: { id: number; date: string; status: { short: string; elapsed: number | null }; venue: { name: string | null; city: string | null } };
  league: { round: string };
  teams: { home: RawTeam; away: RawTeam };
  goals: { home: number | null; away: number | null };
}

// ---------- المحوّلات العامة ----------

export function mapTeam(raw: RawTeam): Team {
  return {
    id: String(raw.id),
    name: raw.name,
    nameEn: raw.name,
    code: guessCode(raw),
    logo: raw.logo,
  };
}

export function mapFixture(raw: RawFixture): Match {
  const status = STATUS_MAP[raw.fixture.status.short] ?? "scheduled";
  return {
    id: String(raw.fixture.id),
    stage: mapStage(raw.league.round),
    home: mapTeam(raw.teams.home),
    away: mapTeam(raw.teams.away),
    homeScore: raw.goals.home,
    awayScore: raw.goals.away,
    status,
    kickoff: raw.fixture.date,
    minute: raw.fixture.status.elapsed ?? undefined,
    venue: raw.fixture.venue.name ?? "—",
    city: raw.fixture.venue.city ?? "—",
  };
}

export function mapFixtures(response: { response: RawFixture[] }): Match[] {
  return response.response.map(mapFixture);
}

// ---------- الترتيب ----------
interface RawStandingRow {
  rank: number;
  team: RawTeam;
  points: number;
  goalsDiff: number;
  group: string;
  all: { played: number; win: number; draw: number; lose: number; goals: { for: number; against: number } };
}

export function mapStandings(response: {
  response: { league: { standings: RawStandingRow[][] } }[];
}): GroupStanding[] {
  const groups: Record<string, StandingRow[]> = {};
  const flat = response.response[0]?.league.standings.flat() ?? [];

  for (const r of flat) {
    const groupName = r.group?.replace(/^Group\s*/i, "") || "—";
    (groups[groupName] ??= []).push({
      team: mapTeam(r.team),
      played: r.all.played,
      won: r.all.win,
      drawn: r.all.draw,
      lost: r.all.lose,
      goalsFor: r.all.goals.for,
      goalsAgainst: r.all.goals.against,
      goalDiff: r.goalsDiff,
      points: r.points,
    });
  }

  return Object.entries(groups).map(([group, rows]) => ({ group, rows }));
}

// ---------- الهدافون / صنّاع الأهداف ----------
interface RawPlayerStat {
  player: { id: number; name: string };
  statistics: { team: RawTeam; goals: { total: number | null; assists: number | null } }[];
}

export function mapPlayerStats(
  response: { response: RawPlayerStat[] },
  metric: "goals" | "assists"
): PlayerStat[] {
  return response.response.map((p) => {
    const st = p.statistics[0];
    return {
      id: String(p.player.id),
      name: p.player.name,
      team: mapTeam(st.team),
      value: (metric === "goals" ? st.goals.total : st.goals.assists) ?? 0,
    };
  });
}

// ============================================================
// تفاصيل المباراة (أحداث + تشكيلات + إحصائيات)
// نقطة fixtures?id= تُرجع كل ذلك في استجابة واحدة.
// ============================================================

const POS_MAP: Record<string, LineupPlayer["position"]> = {
  G: "GK", D: "DF", M: "MF", F: "FW",
};

function mapEventType(type: string, detail: string): MatchEventType | null {
  const t = type.toLowerCase();
  if (t === "goal") return "goal";
  if (t === "subst") return "sub";
  if (t === "var") return "var";
  if (t === "card") {
    return detail.toLowerCase().includes("red") ? "red" : "yellow";
  }
  return null;
}

// تحويل أرقام الإحصائيات (قد تأتي كنسبة "54%" أو رقم أو null)
function toNumber(v: unknown): number {
  if (typeof v === "number") return v;
  if (typeof v === "string") return parseInt(v.replace("%", ""), 10) || 0;
  return 0;
}

// الإحصائيات المختارة للعرض + تسمياتها العربية
const STAT_LABELS: { key: string; label: string; isPercent?: boolean }[] = [
  { key: "Ball Possession", label: "الاستحواذ", isPercent: true },
  { key: "Total Shots", label: "إجمالي التسديدات" },
  { key: "Shots on Goal", label: "على المرمى" },
  { key: "Corner Kicks", label: "الركنيات" },
  { key: "Fouls", label: "الأخطاء" },
  { key: "Yellow Cards", label: "البطاقات الصفراء" },
  { key: "Passes %", label: "دقة التمرير", isPercent: true },
];

interface RawDetailFixture {
  fixture: RawFixture["fixture"];
  league: { round: string };
  teams: { home: RawTeam; away: RawTeam };
  goals: { home: number | null; away: number | null };
  events: Array<{
    time: { elapsed: number; extra: number | null };
    team: { id: number };
    player: { name: string | null };
    assist: { name: string | null };
    type: string;
    detail: string;
  }>;
  lineups: Array<{
    team: { id: number };
    formation: string;
    startXI: Array<{ player: { name: string; number: number; pos: string } }>;
    substitutes: Array<{ player: { name: string; number: number; pos: string } }>;
  }>;
  statistics: Array<{
    team: { id: number };
    statistics: Array<{ type: string; value: unknown }>;
  }>;
}

function mapLineup(
  raw: RawDetailFixture["lineups"][number] | undefined
): TeamLineup {
  if (!raw) return { formation: "—", starters: [], bench: [] };
  const toPlayer = (p: { player: { name: string; number: number; pos: string } }): LineupPlayer => ({
    number: p.player.number,
    name: p.player.name,
    position: POS_MAP[p.player.pos] ?? "MF",
  });
  return {
    formation: raw.formation ?? "—",
    starters: raw.startXI.map(toPlayer),
    bench: raw.substitutes.map(toPlayer),
  };
}

export function mapMatchDetails(response: { response: RawDetailFixture[] }): MatchDetails | null {
  const f = response.response[0];
  if (!f) return null;

  const base = mapFixture(f as unknown as RawFixture);
  const homeId = f.teams.home.id;

  // الأحداث
  const events: MatchEvent[] = f.events
    .map((e, i): MatchEvent | null => {
      const type = mapEventType(e.type, e.detail);
      if (!type) return null;
      return {
        id: String(i),
        minute: Math.max(0, e.time.elapsed + (e.time.extra ?? 0)),
        type,
        side: e.team.id === homeId ? "home" : "away",
        player: e.player.name ?? "—",
        assist: e.assist.name ?? undefined,
        detail: e.detail,
      };
    })
    .filter((e): e is MatchEvent => e !== null);

  // التشكيلات
  const homeLineup = f.lineups.find((l) => l.team.id === homeId);
  const awayLineup = f.lineups.find((l) => l.team.id !== homeId);

  // الإحصائيات
  const homeStats = f.statistics.find((s) => s.team.id === homeId)?.statistics ?? [];
  const awayStats = f.statistics.find((s) => s.team.id !== homeId)?.statistics ?? [];
  const findStat = (arr: typeof homeStats, key: string) =>
    toNumber(arr.find((s) => s.type === key)?.value);

  const stats: StatPair[] = STAT_LABELS.map((s) => ({
    label: s.label,
    home: findStat(homeStats, s.key),
    away: findStat(awayStats, s.key),
    isPercent: s.isPercent,
  }));

  return {
    ...base,
    events,
    stats,
    lineups: { home: mapLineup(homeLineup), away: mapLineup(awayLineup) },
  };
}

// ============================================================
// كائن المزوّد (ينفّذ الواجهة الموحّدة SportsProvider)
// ============================================================

const BASE_URL = process.env.SPORTS_API_BASE_URL ?? "https://v3.football.api-sports.io";
const API_KEY = process.env.SPORTS_API_KEY ?? "";
const LEAGUE = process.env.SPORTS_API_COMPETITION_ID ?? "1";
const SEASON = process.env.SPORTS_API_SEASON ?? "2022";

async function afFetch(path: string, revalidate = 30): Promise<any> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "x-apisports-key": API_KEY },
    next: { revalidate },
  });
  if (!res.ok) throw new Error(`API-Football error ${res.status}`);
  return res.json();
}

export const apiFootballProvider: SportsProvider = {
  name: "api-sports.io",
  async getMatches() {
    return mapFixtures(await afFetch(`/fixtures?league=${LEAGUE}&season=${SEASON}`, 30));
  },
  async getStandings() {
    return mapStandings(await afFetch(`/standings?league=${LEAGUE}&season=${SEASON}`, 120));
  },
  async getTopScorers() {
    return mapPlayerStats(await afFetch(`/players/topscorers?league=${LEAGUE}&season=${SEASON}`, 300), "goals");
  },
  async getTopAssists() {
    return mapPlayerStats(await afFetch(`/players/topassists?league=${LEAGUE}&season=${SEASON}`, 300), "assists");
  },
  async getMatchDetails(id: string) {
    return mapMatchDetails(await afFetch(`/fixtures?id=${id}`, 20));
  },
};
