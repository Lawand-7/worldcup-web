// ============================================================
// الأنواع المشتركة (TypeScript Types) لكامل التطبيق
// مصممة لتكون متوافقة مع بنية الـ API الرياضية الشائعة
// ============================================================

export type MatchStatus = "scheduled" | "live" | "finished";

export type Stage =
  | "group"
  | "round32"
  | "round16"
  | "quarter"
  | "semi"
  | "third"
  | "final";

export interface Team {
  id: string;
  /** الاسم بالعربية */
  name: string;
  /** الاسم بالإنجليزية (مفيد لربط الـ API) */
  nameEn: string;
  /** رمز الدولة ISO (يُستخدم لجلب العلم من flagcdn) */
  code: string;
  /** رابط شعار الفريق من الـ API (يُفضّل على العلم عند توفّره) */
  logo?: string;
  /** المجموعة A..H */
  group?: string;
}

export interface Match {
  id: string;
  stage: Stage;
  group?: string;
  home: Team;
  away: Team;
  homeScore: number | null;
  awayScore: number | null;
  status: MatchStatus;
  /** التوقيت بصيغة ISO 8601 UTC — يُحوّل لتوقيت المستخدم في الواجهة */
  kickoff: string;
  /** الدقيقة الحالية للمباريات المباشرة */
  minute?: number;
  venue: string;
  city: string;
}

export interface StandingRow {
  team: Team;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDiff: number;
  points: number;
}

export interface GroupStanding {
  group: string;
  rows: StandingRow[];
}

export interface PlayerStat {
  id: string;
  name: string;
  team: Team;
  value: number; // عدد الأهداف أو صناعة الأهداف
}

export interface NewsItem {
  id: string;
  text: string;
  /** breaking = خبر عاجل */
  kind: "breaking" | "news";
}

// ============================================================
// تفاصيل المباراة (أحداث + تشكيلات + إحصائيات)
// ============================================================

export type MatchEventType = "goal" | "yellow" | "red" | "sub" | "var";

export interface MatchEvent {
  id: string;
  minute: number;
  type: MatchEventType;
  /** على أي فريق وقع الحدث */
  side: "home" | "away";
  player: string;
  /** لاعب مساعد/خارج (تمريرة حاسمة أو التبديل) */
  assist?: string;
  detail?: string;
}

export interface LineupPlayer {
  number: number;
  name: string;
  /** مركز اللاعب: GK/DF/MF/FW */
  position: "GK" | "DF" | "MF" | "FW";
  captain?: boolean;
}

export interface TeamLineup {
  formation: string; // مثل 4-3-3
  starters: LineupPlayer[];
  bench: LineupPlayer[];
}

/** زوج من القيم (مضيف/ضيف) لإحصائيات المباراة */
export interface StatPair {
  label: string;
  home: number;
  away: number;
  /** هل القيمة نسبة مئوية (مثل الاستحواذ) */
  isPercent?: boolean;
}

/** التفاصيل الكاملة لمباراة واحدة */
export interface MatchDetails extends Match {
  events: MatchEvent[];
  stats: StatPair[];
  lineups: {
    home: TeamLineup;
    away: TeamLineup;
  };
}

// ============================================================
// الأدوار الإقصائية (Knockout Bracket)
// ============================================================

/** خانة في المخطط — قد تكون مباراة محدّدة أو في انتظار التأهّل */
export interface BracketSlot {
  id: string;
  stage: Stage;
  /** ترتيب الخانة داخل الدور (من الأعلى للأسفل) */
  order: number;
  home: Team | null;
  away: Team | null;
  homeScore: number | null;
  awayScore: number | null;
  status: MatchStatus;
  kickoff?: string;
  /** نص توضيحي عند عدم تحدّد الفريق بعد، مثل "متصدّر A" */
  homePlaceholder?: string;
  awayPlaceholder?: string;
  /** ربط الخانة بمباراة فعلية إن وُجدت */
  matchId?: string;
}

export interface BracketRound {
  stage: Stage;
  title: string;
  slots: BracketSlot[];
}
