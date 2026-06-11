// ============================================================
// مزوّد football-data.org (v4)
// ------------------------------------------------------------
// يحوي بيانات كأس العالم 2026 الفعلية على الخطة المجانية.
// المصادقة عبر رأس X-Auth-Token. الحد: 10 طلبات/دقيقة.
// المرجع: https://docs.football-data.org/
// ============================================================

import type {
  Match, MatchStatus, Stage, Team, GroupStanding, StandingRow,
  PlayerStat, MatchDetails,
} from "@/lib/types";
import type { SportsProvider } from "@/lib/providers/types";

const BASE = "https://api.football-data.org/v4";
const TOKEN = process.env.FOOTBALL_DATA_TOKEN ?? "";
const COMPETITION = process.env.FOOTBALL_DATA_COMPETITION ?? "WC";

async function fdFetch<T>(path: string, revalidate = 60): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "X-Auth-Token": TOKEN },
    next: { revalidate },
  });
  if (!res.ok) throw new Error(`football-data error ${res.status}`);
  return res.json() as Promise<T>;
}

// ---------- خرائط التحويل ----------

const STATUS_MAP: Record<string, MatchStatus> = {
  SCHEDULED: "scheduled", TIMED: "scheduled", POSTPONED: "scheduled",
  IN_PLAY: "live", PAUSED: "live", SUSPENDED: "live",
  FINISHED: "finished", AWARDED: "finished",
};

const STAGE_MAP: Record<string, Stage> = {
  GROUP_STAGE: "group",
  LAST_32: "round32",
  LAST_16: "round16",
  QUARTER_FINALS: "quarter",
  SEMI_FINALS: "semi",
  THIRD_PLACE: "third",
  FINAL: "final",
};

interface FDTeam {
  id: number;
  name: string | null;
  tla?: string | null;
  crest?: string | null;
}

function mapTeam(raw: FDTeam | null): Team {
  if (!raw || !raw.name) {
    return { id: "tbd", name: "غير محدّد", nameEn: "TBD", code: "" };
  }
  return {
    id: String(raw.id),
    name: raw.name,
    nameEn: raw.name,
    code: (raw.tla ?? "").toLowerCase(),
    logo: raw.crest ?? undefined,
  };
}

interface FDMatch {
  id: number;
  utcDate: string;
  status: string;
  stage: string;
  group: string | null;
  venue: string | null;
  homeTeam: FDTeam;
  awayTeam: FDTeam;
  score: { fullTime: { home: number | null; away: number | null } };
  minute?: number | null;
}

function mapMatch(m: FDMatch): Match {
  return {
    id: String(m.id),
    stage: STAGE_MAP[m.stage] ?? "group",
    group: m.group ? m.group.replace(/^GROUP_/, "") : undefined,
    home: mapTeam(m.homeTeam),
    away: mapTeam(m.awayTeam),
    homeScore: m.score.fullTime.home,
    awayScore: m.score.fullTime.away,
    status: STATUS_MAP[m.status] ?? "scheduled",
    kickoff: m.utcDate,
    minute: m.minute ?? undefined,
    venue: m.venue ?? "—",
    city: "—",
  };
}

interface FDStandingRow {
  team: FDTeam;
  playedGames: number;
  won: number;
  draw: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}

// ---------- المزوّد ----------

export const footballDataProvider: SportsProvider = {
  name: "football-data.org",

  async getMatches(): Promise<Match[]> {
    const data = await fdFetch<{ matches: FDMatch[] }>(
      `/competitions/${COMPETITION}/matches`,
      30
    );
    return data.matches.map(mapMatch);
  },

  async getStandings(): Promise<GroupStanding[]> {
    const data = await fdFetch<{
      standings: { type: string; group: string | null; table: FDStandingRow[] }[];
    }>(`/competitions/${COMPETITION}/standings`, 120);

    return data.standings
      .filter((s) => s.type === "TOTAL" && s.group)
      .map((s) => ({
        group: (s.group ?? "").replace(/^Group\s*/i, ""),
        rows: s.table.map(
          (r): StandingRow => ({
            team: mapTeam(r.team),
            played: r.playedGames,
            won: r.won,
            drawn: r.draw,
            lost: r.lost,
            goalsFor: r.goalsFor,
            goalsAgainst: r.goalsAgainst,
            goalDiff: r.goalDifference,
            points: r.points,
          })
        ),
      }));
  },

  async getTopScorers(): Promise<PlayerStat[]> {
    const data = await fdFetch<{
      scorers: { player: { id: number; name: string }; team: FDTeam; goals: number | null }[];
    }>(`/competitions/${COMPETITION}/scorers?limit=10`, 300);
    return data.scorers.map((s) => ({
      id: String(s.player.id),
      name: s.player.name,
      team: mapTeam(s.team),
      value: s.goals ?? 0,
    }));
  },

  async getTopAssists(): Promise<PlayerStat[]> {
    // football-data يضمّن صناعة الأهداف ضمن نفس قائمة الهدافين
    const data = await fdFetch<{
      scorers: { player: { id: number; name: string }; team: FDTeam; assists: number | null }[];
    }>(`/competitions/${COMPETITION}/scorers?limit=20`, 300);
    return data.scorers
      .map((s) => ({
        id: String(s.player.id),
        name: s.player.name,
        team: mapTeam(s.team),
        value: s.assists ?? 0,
      }))
      .filter((p) => p.value > 0)
      .sort((a, b) => b.value - a.value)
      .slice(0, 10);
  },

  async getMatchDetails(id: string): Promise<MatchDetails | null> {
    // الخطة المجانية لا توفّر الأحداث/التشكيلات — نعيد البنية الأساسية.
    const m = await fdFetch<FDMatch>(`/matches/${id}`, 30).catch(() => null);
    if (!m) return null;
    const base = mapMatch(m);
    return {
      ...base,
      events: [],
      stats: [],
      lineups: {
        home: { formation: "—", starters: [], bench: [] },
        away: { formation: "—", starters: [], bench: [] },
      },
    };
  },
};
