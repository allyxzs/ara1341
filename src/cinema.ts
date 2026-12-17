// cinema.ts — core of ARA 1341 Classic Cinema Guide.
// A built-in catalog of classic films (title/year/director/themes/moods/
// runtime) plus a ranked recommendation engine: mood, themes, maximum
// runtime and era preference become a score, a screening path for the
// evening and three-act structure notes. Pure, deterministic, offline.

export class ErroCinema extends Error {}

export type Era = "silent" | "golden" | "postwar" | "newwave" | "seventies";
export const ERAS: Era[] = ["silent", "golden", "postwar", "newwave", "seventies"];
export const MOODS = ["joyful", "melancholic", "tense", "romantic", "contemplative", "adventurous", "dark", "uplifting"] as const;
export const THEMES = ["love", "identity", "power", "city", "war", "family", "justice", "art", "journey", "society", "memory", "technology"] as const;
export type Mood = (typeof MOODS)[number];
export type Theme = (typeof THEMES)[number];

export interface Film {
  id: string; title: string; year: number; director: string;
  minutes: number; moods: Mood[]; themes: Theme[]; acclaim: number;
  story: string;
  acts: { setup: string; confrontation: string; resolution: string };
}

const f = (id: string, title: string, year: number, director: string, minutes: number,
  moods: Mood[], themes: Theme[], acclaim: number, story: string,
  setup: string, confrontation: string, resolution: string): Film =>
  ({ id, title, year, director, minutes, moods, themes, acclaim, story, acts: { setup, confrontation, resolution } });

export const CATALOG: Film[] = [
  f("nosferatu", "Nosferatu", 1922, "F. W. Murnau", 94, ["dark", "tense"], ["city", "journey"], 8.6,
    "A shadow crosses the sea toward a sleeping town.",
    "A clerk travels to a distant castle to close a property deal.",
    "The count sails home with plague rats in his coffins.",
    "A woman's sacrifice holds the vampire until sunrise."),
  f("the-general", "The General", 1926, "Buster Keaton", 67, ["joyful", "adventurous"], ["war", "journey", "love"], 8.8,
    "A locomotive engineer chases his stolen train through a war.",
    "Rejected by the army, Johnny Gray tends his beloved engine.",
    "Spies steal the train and he pursues it single-handed.",
    "He returns a hero, with the engine and the girl."),
  f("metropolis", "Metropolis", 1927, "Fritz Lang", 153, ["dark", "contemplative"], ["city", "technology", "society", "power"], 8.9,
    "A divided city of towers and tunnels seeks a mediator.",
    "The ruler's son discovers the workers' city below.",
    "A robot double stirs the workers to revolt and flood.",
    "Head and hands are joined by the heart between them."),
  f("city-lights", "City Lights", 1931, "Charlie Chaplin", 87, ["romantic", "melancholic", "joyful"], ["love", "city", "society"], 9.3,
    "A tramp loves a blind flower seller who thinks he is rich.",
    "The Tramp meets the flower girl and a drunken millionaire.",
    "He works, boxes and steals to pay for her eye operation.",
    "She sees him at last — and knows him by his hands."),
  f("modern-times", "Modern Times", 1936, "Charlie Chaplin", 87, ["joyful", "melancholic"], ["technology", "society", "city", "love"], 9.0,
    "A factory worker is chewed up by the assembly line.",
    "The Tramp tightens bolts until the machine swallows him.",
    "Jobs, jail and hunger keep separating him from the Gamin.",
    "They walk down the road together, still smiling."),
  f("citizen-kane", "Citizen Kane", 1941, "Orson Welles", 119, ["contemplative", "dark"], ["power", "memory", "identity", "society"], 9.2,
    "A reporter's search for one word unlocks a tycoon's life.",
    "Kane dies whispering 'Rosebud' and a newsreel sums him up.",
    "Friends and wives recall the empire and the emptiness.",
    "The sled burns: the answer was a lost childhood."),
  f("casablanca", "Casablanca", 1942, "Michael Curtiz", 102, ["romantic", "melancholic", "tense"], ["love", "war", "city", "justice"], 9.4,
    "A cynical café owner must choose between love and virtue.",
    "Rick runs his café above the war's refugee crossroads.",
    "Ilsa returns, and two letters of transit change hands.",
    "Rick gives up Ilsa so she and Victor can escape."),
  f("bicycle-thieves", "Bicycle Thieves", 1948, "Vittorio De Sica", 89, ["melancholic", "contemplative"], ["family", "city", "society", "justice"], 9.1,
    "A father and son search Rome for a stolen bicycle.",
    "Antonio finally gets a job that needs his bicycle.",
    "It is stolen on day one; father and son scour the city.",
    "Desperate, he steals one himself and is shamed before his son."),
  f("rashomon", "Rashomon", 1950, "Akira Kurosawa", 88, ["contemplative", "tense"], ["justice", "identity", "memory", "society"], 9.0,
    "Four witnesses tell four truths about one crime in a forest.",
    "A woodcutter and a priest shelter from rain under a gate.",
    "Bandit, wife, husband and woodcutter contradict each other.",
    "An abandoned baby restores a thread of faith in people."),
  f("singin-in-the-rain", "Singin' in the Rain", 1952, "Gene Kelly & Stanley Donen", 103, ["joyful", "romantic", "uplifting"], ["art", "love", "technology", "identity"], 9.1,
    "Silent stars scramble to survive the arrival of sound.",
    "Don Lockwood is a silent-film idol with a squeaky co-star.",
    "Their talkie flops; a musical rescue needs a hidden voice.",
    "The curtain rises on the real singer — and the real couple."),
  f("seven-samurai", "Seven Samurai", 1954, "Akira Kurosawa", 207, ["adventurous", "tense", "uplifting"], ["war", "society", "justice", "family"], 9.5,
    "Farmers hire seven swordsmen to defend their harvest.",
    "A village, raided yearly, begs masterless samurai for help.",
    "Training, fortifying and the first skirmishes bind them.",
    "The bandits fall; the farmers plant, the survivors move on."),
  f("rear-window", "Rear Window", 1954, "Alfred Hitchcock", 112, ["tense", "romantic"], ["city", "love", "justice", "identity"], 9.2,
    "A photographer with a broken leg spies a possible murder.",
    "Jeff watches his courtyard neighbours from his wheelchair.",
    "A wife vanishes; a trunk and a garden raise suspicion.",
    "The suspected killer crosses the courtyard to Jeff's door."),
  f("vertigo", "Vertigo", 1958, "Alfred Hitchcock", 128, ["dark", "romantic", "melancholic"], ["love", "identity", "memory", "city"], 9.0,
    "A detective's fear of heights entangles him in obsession.",
    "Scottie, retired by vertigo, follows a friend's haunted wife.",
    "She falls; later he meets her double and remakes her.",
    "The tower reveals the plot — and repeats the fall."),
  f("some-like-it-hot", "Some Like It Hot", 1959, "Billy Wilder", 121, ["joyful", "romantic"], ["identity", "love", "art", "journey"], 9.1,
    "Two musicians hide from gangsters in an all-girl band.",
    "Joe and Jerry witness a mob hit and grab disguises.",
    "Florida, a ukulele singer and a millionaire complicate the act.",
    "'Nobody's perfect' — the disguises come off at sea."),
  f("breathless", "Breathless", 1960, "Jean-Luc Godard", 90, ["joyful", "dark", "tense"], ["city", "love", "identity", "art"], 8.7,
    "A car thief and an American student drift through Paris.",
    "Michel steals a car, shoots a policeman, hides with Patricia.",
    "They talk, hide and stall while the police close in.",
    "Betrayed, he runs down the street and falls still posing."),
  f("lawrence-of-arabia", "Lawrence of Arabia", 1962, "David Lean", 218, ["adventurous", "contemplative"], ["war", "journey", "identity", "power"], 9.3,
    "An officer becomes a legend in the desert, then a stranger.",
    "Lawrence is sent to observe the Arab revolt.",
    "Aqaba, guerrilla war and fame remake him.",
    "Damascus politics discard him; the desert lets him go."),
  f("persona", "Persona", 1966, "Ingmar Bergman", 83, ["contemplative", "dark"], ["identity", "art", "memory"], 8.9,
    "An actress who stopped speaking and her nurse merge identities.",
    "Elisabet falls silent on stage; Alma cares for her by the sea.",
    "Confessions and cruelty blur who is who.",
    "The film itself burns and restarts around their faces."),
  f("2001", "2001: A Space Odyssey", 1968, "Stanley Kubrick", 149, ["contemplative", "tense"], ["technology", "journey", "identity", "society"], 9.2,
    "From a bone thrown skyward to a computer that will not obey.",
    "A monolith nudges apes toward tools; a lunar one points to Jupiter.",
    "HAL 9000 turns the mission into a duel of wits.",
    "Beyond the infinite, the astronaut is reborn as a star child."),
  f("the-godfather", "The Godfather", 1972, "Francis Ford Coppola", 175, ["dark", "tense"], ["family", "power", "society", "justice"], 9.6,
    "A crime family's reluctant son inherits the empire.",
    "Don Corleone refuses a drug deal and is shot for it.",
    "Michael avenges him and exiles himself, then returns colder.",
    "Baptism and murder intercut: the new Don receives homage."),
  f("amarcord", "Amarcord", 1973, "Federico Fellini", 123, ["joyful", "melancholic", "contemplative"], ["memory", "family", "city", "society"], 8.8,
    "A year of seasons and pranks in a small Italian town.",
    "Spring puffballs open a year of school, church and cinema.",
    "Fascist parades, a peacock in snow, an ocean liner at dawn.",
    "A wedding in the fields closes the circle of memory."),
];

export function eraOf(year: number): Era {
  if (year < 1930) return "silent";
  if (year < 1950) return "golden";
  if (year < 1960) return "postwar";
  if (year < 1970) return "newwave";
  return "seventies";
}

export interface Request {
  mood?: Mood; themes?: Theme[]; maxMinutes?: number; era?: Era; limit?: number;
}

export interface Recommendation {
  id: string; title: string; year: number; director: string; minutes: number;
  era: Era; moods: Mood[]; themes: Theme[]; acclaim: number; score: number;
  reasons: string[]; story: string;
  acts: { setup: string; confrontation: string; resolution: string };
}

export interface Guide {
  referenceDate: string;
  request: { mood: Mood | null; themes: Theme[]; maxMinutes: number | null; era: Era | null; limit: number };
  catalogSize: number; considered: number;
  recommendations: Recommendation[];
  screeningPath: { step: number; id: string; title: string; startsAt: string; minutes: number; role: string }[];
  evening: { films: number; screenMinutes: number; intermissions: number; totalMinutes: number; endsAt: string };
  summary: { topPick: string | null; erasCovered: Era[]; averageMinutes: number; oldestYear: number | null; newestYear: number | null };
}

function clock(startMin: number): string {
  const m = ((startMin % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}
const round2 = (v: number) => Math.round(v * 100) / 100;

export function parseRequest(input: unknown): Required<Omit<Request, "mood" | "era" | "maxMinutes">> & Request {
  if (input === undefined || input === null) input = {};
  if (typeof input !== "object" || Array.isArray(input)) throw new ErroCinema("request must be a JSON object");
  const o = input as Record<string, unknown>;
  const req: Request & { themes: Theme[]; limit: number } = { themes: [], limit: 5 };
  if (o.mood !== undefined && o.mood !== null && o.mood !== "") {
    if (!(MOODS as readonly string[]).includes(o.mood as string))
      throw new ErroCinema(`mood must be one of: ${MOODS.join(", ")}`);
    req.mood = o.mood as Mood;
  }
  if (o.themes !== undefined) {
    if (!Array.isArray(o.themes)) throw new ErroCinema("themes must be an array");
    for (const t of o.themes) {
      if (!(THEMES as readonly string[]).includes(t as string))
        throw new ErroCinema(`unknown theme: ${String(t)} (use: ${THEMES.join(", ")})`);
      if (!req.themes.includes(t as Theme)) req.themes.push(t as Theme);
    }
  }
  if (o.maxMinutes !== undefined && o.maxMinutes !== null) {
    const v = Number(o.maxMinutes);
    if (!Number.isFinite(v) || v < 30 || v > 600) throw new ErroCinema("maxMinutes must be between 30 and 600");
    req.maxMinutes = Math.round(v);
  }
  if (o.era !== undefined && o.era !== null && o.era !== "") {
    if (!ERAS.includes(o.era as Era)) throw new ErroCinema(`era must be one of: ${ERAS.join(", ")}`);
    req.era = o.era as Era;
  }
  if (o.limit !== undefined && o.limit !== null) {
    const v = Number(o.limit);
    if (!Number.isInteger(v) || v < 1 || v > 12) throw new ErroCinema("limit must be an integer 1..12");
    req.limit = v;
  }
  return req;
}

export function recommend(input: unknown, referenceDate = "2026-12-17"): Guide {
  const req = parseRequest(input);
  const pool = CATALOG.filter((film) => req.maxMinutes === undefined || film.minutes <= req.maxMinutes);
  const scored: Recommendation[] = pool.map((film) => {
    const reasons: string[] = [];
    let score = film.acclaim; // base: enduring acclaim, 0–10
    if (req.mood) {
      if (film.moods[0] === req.mood) { score += 40; reasons.push("mood_primary"); }
      else if (film.moods.includes(req.mood)) { score += 26; reasons.push("mood_match"); }
    }
    const hits = req.themes.filter((t) => film.themes.includes(t));
    if (hits.length) { score += Math.min(45, hits.length * 16); reasons.push(...hits.map((t) => `theme_${t}`)); }
    if (req.era && eraOf(film.year) === req.era) { score += 15; reasons.push("era_match"); }
    if (req.maxMinutes !== undefined) {
      const slack = req.maxMinutes - film.minutes;
      score += Math.max(0, 8 - slack / 30); // snug fit to the evening
      reasons.push("fits_evening");
    }
    if (!reasons.length) reasons.push("acclaim");
    return {
      id: film.id, title: film.title, year: film.year, director: film.director,
      minutes: film.minutes, era: eraOf(film.year), moods: film.moods, themes: film.themes,
      acclaim: film.acclaim, score: round2(score), reasons, story: film.story, acts: film.acts,
    };
  }).sort((a, b) => b.score - a.score || b.acclaim - a.acclaim || a.year - b.year || a.title.localeCompare(b.title));

  const recommendations = scored.slice(0, req.limit);
  // Screening path: shortest first as opener, top pick as the feature,
  // a short closer — an evening that builds instead of exhausting.
  const pathFilms = [...recommendations].slice(0, 3);
  const roles = ["opener", "feature", "closer"];
  let cursor = 19 * 60; // doors 19:00
  const screeningPath = pathFilms.map((film, i) => {
    const entry = { step: i + 1, id: film.id, title: film.title, startsAt: clock(cursor), minutes: film.minutes, role: roles[i] };
    cursor += film.minutes + (i < pathFilms.length - 1 ? 15 : 0);
    return entry;
  });
  const screenMinutes = pathFilms.reduce((s, x) => s + x.minutes, 0);
  const intermissions = Math.max(0, pathFilms.length - 1);
  return {
    referenceDate,
    request: { mood: req.mood ?? null, themes: req.themes, maxMinutes: req.maxMinutes ?? null, era: req.era ?? null, limit: req.limit },
    catalogSize: CATALOG.length, considered: pool.length,
    recommendations, screeningPath,
    evening: {
      films: pathFilms.length, screenMinutes, intermissions,
      totalMinutes: screenMinutes + intermissions * 15, endsAt: clock(cursor),
    },
    summary: {
      topPick: recommendations[0]?.id ?? null,
      erasCovered: [...new Set(recommendations.map((r) => r.era))],
      averageMinutes: recommendations.length ? round2(recommendations.reduce((s, r) => s + r.minutes, 0) / recommendations.length) : 0,
      oldestYear: recommendations.length ? Math.min(...recommendations.map((r) => r.year)) : null,
      newestYear: recommendations.length ? Math.max(...recommendations.map((r) => r.year)) : null,
    },
  };
}

export function catalogSummary(): { count: number; byEra: Record<Era, number>; totalMinutes: number } {
  const byEra = Object.fromEntries(ERAS.map((e) => [e, 0])) as Record<Era, number>;
  for (const film of CATALOG) byEra[eraOf(film.year)]++;
  return { count: CATALOG.length, byEra, totalMinutes: CATALOG.reduce((s, x) => s + x.minutes, 0) };
}
