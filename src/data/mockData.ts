import type {
  Match,
  GroupStanding,
  PlayerStat,
  NewsItem,
  Team,
  MatchDetails,
  MatchEvent,
  TeamLineup,
  StatPair,
  BracketRound,
} from "@/lib/types";

// ============================================================
// بيانات تجريبية (Mock Data)
// تُستخدم أثناء التطوير وقبل ربط الـ API الرياضي الحقيقي.
// نفس بنية الكائنات ستأتي من الـ API لاحقاً دون تغيير الواجهة.
// ============================================================

// تاريخ افتراضي لانطلاق البطولة (يُستخدم في العداد التنازلي)
export const TOURNAMENT_START = "2026-06-11T16:00:00Z";

export const teams: Record<string, Team> = {
  qat: { id: "qat", name: "قطر", nameEn: "Qatar", code: "qa", group: "A" },
  ecu: { id: "ecu", name: "الإكوادور", nameEn: "Ecuador", code: "ec", group: "A" },
  sen: { id: "sen", name: "السنغال", nameEn: "Senegal", code: "sn", group: "A" },
  ned: { id: "ned", name: "هولندا", nameEn: "Netherlands", code: "nl", group: "A" },
  eng: { id: "eng", name: "إنجلترا", nameEn: "England", code: "gb-eng", group: "B" },
  irn: { id: "irn", name: "إيران", nameEn: "Iran", code: "ir", group: "B" },
  usa: { id: "usa", name: "أمريكا", nameEn: "USA", code: "us", group: "B" },
  arg: { id: "arg", name: "الأرجنتين", nameEn: "Argentina", code: "ar", group: "C" },
  ksa: { id: "ksa", name: "السعودية", nameEn: "Saudi Arabia", code: "sa", group: "C" },
  mex: { id: "mex", name: "المكسيك", nameEn: "Mexico", code: "mx", group: "C" },
  fra: { id: "fra", name: "فرنسا", nameEn: "France", code: "fr", group: "D" },
  bra: { id: "bra", name: "البرازيل", nameEn: "Brazil", code: "br", group: "D" },
};

// مساعد لإنشاء وقت نسبي من الآن
const hoursFromNow = (h: number) => new Date(Date.now() + h * 3600_000).toISOString();

export const matches: Match[] = [
  {
    id: "m1",
    stage: "group",
    group: "A",
    home: teams.qat,
    away: teams.ecu,
    homeScore: 0,
    awayScore: 2,
    status: "finished",
    kickoff: hoursFromNow(-48),
    venue: "استاد البيت",
    city: "الخور",
  },
  {
    id: "m2",
    stage: "group",
    group: "B",
    home: teams.eng,
    away: teams.irn,
    homeScore: 2,
    awayScore: 1,
    status: "live",
    minute: 67,
    kickoff: hoursFromNow(-1),
    venue: "استاد خليفة الدولي",
    city: "الريان",
  },
  {
    id: "m3",
    stage: "group",
    group: "C",
    home: teams.arg,
    away: teams.ksa,
    homeScore: null,
    awayScore: null,
    status: "scheduled",
    kickoff: hoursFromNow(5),
    venue: "استاد لوسيل",
    city: "لوسيل",
  },
  {
    id: "m4",
    stage: "group",
    group: "D",
    home: teams.fra,
    away: teams.bra,
    homeScore: null,
    awayScore: null,
    status: "scheduled",
    kickoff: hoursFromNow(28),
    venue: "استاد 974",
    city: "الدوحة",
  },
  {
    id: "m5",
    stage: "group",
    group: "A",
    home: teams.sen,
    away: teams.ned,
    homeScore: null,
    awayScore: null,
    status: "scheduled",
    kickoff: hoursFromNow(52),
    venue: "استاد الثمامة",
    city: "الدوحة",
  },
  {
    id: "m6",
    stage: "final",
    home: teams.arg,
    away: teams.fra,
    homeScore: null,
    awayScore: null,
    status: "scheduled",
    kickoff: hoursFromNow(120),
    venue: "استاد لوسيل",
    city: "لوسيل",
  },
];

const row = (team: Team, p: number, w: number, d: number, l: number, gf: number, ga: number) => ({
  team,
  played: p,
  won: w,
  drawn: d,
  lost: l,
  goalsFor: gf,
  goalsAgainst: ga,
  goalDiff: gf - ga,
  points: w * 3 + d,
});

export const standings: GroupStanding[] = [
  {
    group: "A",
    rows: [
      row(teams.ned, 3, 2, 1, 0, 5, 1),
      row(teams.ecu, 3, 1, 1, 1, 4, 3),
      row(teams.sen, 3, 1, 0, 2, 5, 4),
      row(teams.qat, 3, 0, 0, 3, 1, 7),
    ],
  },
  {
    group: "B",
    rows: [
      row(teams.eng, 3, 2, 1, 0, 9, 2),
      row(teams.usa, 3, 1, 2, 0, 2, 1),
      row(teams.irn, 3, 1, 0, 2, 4, 7),
    ],
  },
];

export const topScorers: PlayerStat[] = [
  { id: "p1", name: "ليونيل ميسي", team: teams.arg, value: 7 },
  { id: "p2", name: "كيليان مبابي", team: teams.fra, value: 6 },
  { id: "p3", name: "هاري كين", team: teams.eng, value: 5 },
  { id: "p4", name: "نيمار", team: teams.bra, value: 4 },
  { id: "p5", name: "ساديو ماني", team: teams.sen, value: 3 },
];

export const topAssists: PlayerStat[] = [
  { id: "a1", name: "ليونيل ميسي", team: teams.arg, value: 5 },
  { id: "a2", name: "أنطوان غريزمان", team: teams.fra, value: 4 },
  { id: "a3", name: "بوكايو ساكا", team: teams.eng, value: 3 },
  { id: "a4", name: "فينيسيوس جونيور", team: teams.bra, value: 3 },
];

export const news: NewsItem[] = [
  { id: "n1", kind: "breaking", text: "إنجلترا تتقدم على إيران 2-1 في الدقيقة 67" },
  { id: "n2", kind: "news", text: "ميسي يتصدّر قائمة الهدافين برصيد 7 أهداف" },
  { id: "n3", kind: "breaking", text: "الأرجنتين والسعودية على ملعب لوسيل بعد 5 ساعات" },
  { id: "n4", kind: "news", text: "هولندا تتأهل لدور الـ16 متصدرةً المجموعة A" },
  { id: "n5", kind: "news", text: "قمة منتظرة بين فرنسا والبرازيل غداً على استاد 974" },
];

// ============================================================
// تفاصيل المباريات (Match Details) — مفهرسة حسب معرّف المباراة
// ============================================================

// مساعد لتكوين تشكيلة افتراضية
function lineup(formation: string, names: string[]): TeamLineup {
  const positions: TeamLineup["starters"][number]["position"][] = [
    "GK", "DF", "DF", "DF", "DF", "MF", "MF", "MF", "FW", "FW", "FW",
  ];
  return {
    formation,
    starters: names.slice(0, 11).map((name, i) => ({
      number: i + 1,
      name,
      position: positions[i] ?? "MF",
      captain: i === 9,
    })),
    bench: ["بديل حارس", "بديل مدافع", "بديل وسط", "بديل مهاجم"].map((name, i) => ({
      number: 12 + i,
      name,
      position: "MF" as const,
    })),
  };
}

const engLineup = lineup("4-3-3", [
  "بيكفورد", "وولكر", "ستونز", "ماغواير", "شو",
  "رايس", "بيلينغهام", "ماونت", "ساكا", "كين", "فودين",
]);
const irnLineup = lineup("4-5-1", [
  "بيرانفاند", "أميري", "حسيني", "بور علي", "خاكزاده",
  "نوراللهي", "عزت اللهي", "حاج صفي", "جهانبخش", "طارمي", "أنصاري",
]);

const m2Events: MatchEvent[] = [
  { id: "e1", minute: 12, type: "goal", side: "home", player: "هاري كين", assist: "بوكايو ساكا" },
  { id: "e2", minute: 34, type: "yellow", side: "away", player: "حاج صفي" },
  { id: "e3", minute: 41, type: "goal", side: "away", player: "مهدي طارمي" },
  { id: "e4", minute: 58, type: "goal", side: "home", player: "بوكايو ساكا", assist: "جود بيلينغهام" },
  { id: "e5", minute: 63, type: "sub", side: "home", player: "فيل فودين", assist: "ماركوس راشفورد" },
];

const m2Stats: StatPair[] = [
  { label: "الاستحواذ", home: 62, away: 38, isPercent: true },
  { label: "التسديدات", home: 14, away: 7 },
  { label: "التسديدات على المرمى", home: 6, away: 3 },
  { label: "الركنيات", home: 8, away: 2 },
  { label: "الأخطاء", home: 9, away: 13 },
  { label: "البطاقات الصفراء", home: 1, away: 2 },
];

// نبني تفاصيل لكل مباراة: المباريات المباشرة/المنتهية بأحداث كاملة،
// والقادمة بتشكيلات متوقّعة وأحداث فارغة.
export const matchDetails: Record<string, MatchDetails> = Object.fromEntries(
  matches.map((m) => {
    const isM2 = m.id === "m2";
    return [
      m.id,
      {
        ...m,
        events: isM2 ? m2Events : [],
        stats: isM2
          ? m2Stats
          : [
              { label: "الاستحواذ", home: 50, away: 50, isPercent: true },
              { label: "التسديدات", home: 0, away: 0 },
              { label: "الركنيات", home: 0, away: 0 },
            ],
        lineups: {
          home: m.home.id === "eng" ? engLineup : lineup("4-3-3", Array(11).fill("لاعب")),
          away: m.away.id === "irn" ? irnLineup : lineup("4-4-2", Array(11).fill("لاعب")),
        },
      },
    ];
  })
);

// ============================================================
// مخطط الأدوار الإقصائية (Knockout Bracket)
// ============================================================

export const bracket: BracketRound[] = [
  {
    stage: "quarter",
    title: "ربع النهائي",
    slots: [
      { id: "qf1", stage: "quarter", order: 1, home: teams.ned, away: teams.arg, homeScore: 2, awayScore: 4, status: "finished" },
      { id: "qf2", stage: "quarter", order: 2, home: teams.bra, away: teams.fra, homeScore: 1, awayScore: 1, status: "finished" },
      { id: "qf3", stage: "quarter", order: 3, home: teams.eng, away: teams.sen, homeScore: 3, awayScore: 0, status: "finished" },
      { id: "qf4", stage: "quarter", order: 4, home: teams.mex, away: teams.usa, homeScore: 0, awayScore: 0, status: "scheduled", kickoff: hoursFromNow(8) },
    ],
  },
  {
    stage: "semi",
    title: "نصف النهائي",
    slots: [
      { id: "sf1", stage: "semi", order: 1, home: teams.arg, away: teams.fra, homeScore: 3, awayScore: 0, status: "finished" },
      { id: "sf2", stage: "semi", order: 2, home: teams.eng, away: null, homeScore: null, awayScore: null, status: "scheduled", awayPlaceholder: "الفائز من ر4" },
    ],
  },
  {
    stage: "final",
    title: "النهائي",
    slots: [
      { id: "f1", stage: "final", order: 1, home: teams.arg, away: null, homeScore: null, awayScore: null, status: "scheduled", awayPlaceholder: "الفائز من ن2", matchId: "m6" },
    ],
  },
];
