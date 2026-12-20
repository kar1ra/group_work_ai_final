import type { ContentLanguage, UiLanguage, TranslationKey } from "./translations";
import type { VideoResult } from "./mock-data";

export type Subject = "linear_algebra" | "calculus" | "discrete_math" | "probability";
export interface CatalogVideo { id: number; subject: Subject; topic: string; lang: ContentLanguage; videoId: string; minutes: number; level: "basic" | "medium" | "advanced" }
export const SUBJECT_KEYS: Record<Subject, TranslationKey> = { linear_algebra: "subjectLinearAlgebra", calculus: "subjectCalculus", discrete_math: "subjectDiscreteMath", probability: "subjectProbability" };
export const SUBJECT_NAMES: Record<Subject, string> = {
  linear_algebra: "Linear algebra линейная алгебра сызықтық алгебра",
  calculus: "Calculus mathematical analysis математический анализ математикалық талдау",
  discrete_math: "Discrete mathematics дискретная математика дискретті математика",
  probability: "Probability theory теория вероятностей ықтималдықтар теориясы",
};
export const CATALOG: readonly CatalogVideo[] = [
  {
    "id": 1,
    "subject": "linear_algebra",
    "topic": "умножение матриц",
    "lang": "ru",
    "videoId": "Ye4lx98j71w",
    "minutes": 8.5,
    "level": "basic"
  },
  {
    "id": 2,
    "subject": "linear_algebra",
    "topic": "определитель",
    "lang": "ru",
    "videoId": "UikJ3Gma6H0",
    "minutes": 13.6,
    "level": "basic"
  },
  {
    "id": 3,
    "subject": "linear_algebra",
    "topic": "метод Гаусса / СЛАУ",
    "lang": "ru",
    "videoId": "_c_Qs8TqLqk",
    "minutes": 6.9,
    "level": "medium"
  },
  {
    "id": 4,
    "subject": "linear_algebra",
    "topic": "собственные значения и векторы",
    "lang": "ru",
    "videoId": "Il_OPxc_Xiw",
    "minutes": 10.3,
    "level": "medium"
  },
  {
    "id": 5,
    "subject": "linear_algebra",
    "topic": "линейная оболочка и базис",
    "lang": "ru",
    "videoId": "jpdIFju7m60",
    "minutes": 5.3,
    "level": "medium"
  },
  {
    "id": 6,
    "subject": "linear_algebra",
    "topic": "диагональная матрица линейного оператора",
    "lang": "ru",
    "videoId": "lmh0DWpw6kE",
    "minutes": 16.9,
    "level": "advanced"
  },
  {
    "id": 24,
    "subject": "linear_algebra",
    "topic": "Matrix multiplication",
    "lang": "en",
    "videoId": "2spTnAiQg4M",
    "minutes": 10.8,
    "level": "basic"
  },
  {
    "id": 25,
    "subject": "linear_algebra",
    "topic": "Determinant of a matrix",
    "lang": "en",
    "videoId": "Ip3X9LOh2dk",
    "minutes": 10.1,
    "level": "basic"
  },
  {
    "id": 26,
    "subject": "linear_algebra",
    "topic": "Gaussian elimination / Systems of linear equations",
    "lang": "en",
    "videoId": "eDb6iugi6Uk",
    "minutes": 18.7,
    "level": "medium"
  },
  {
    "id": 27,
    "subject": "linear_algebra",
    "topic": "Eigenvalues and eigenvectors",
    "lang": "en",
    "videoId": "PFDu9oVAE-g",
    "minutes": 17.3,
    "level": "medium"
  },
  {
    "id": 28,
    "subject": "linear_algebra",
    "topic": "Linear independence and basis",
    "lang": "en",
    "videoId": "k7RM-ot2NWY",
    "minutes": 10.0,
    "level": "medium"
  },
  {
    "id": 29,
    "subject": "linear_algebra",
    "topic": "Matrix diagonalization",
    "lang": "en",
    "videoId": "WTLl03D4TNA",
    "minutes": 8.7,
    "level": "advanced"
  },
  {
    "id": 7,
    "subject": "calculus",
    "topic": "пределы",
    "lang": "ru",
    "videoId": "mYTjFjT156U",
    "minutes": 9.6,
    "level": "basic"
  },
  {
    "id": 8,
    "subject": "calculus",
    "topic": "производная",
    "lang": "ru",
    "videoId": "3fGVuco4I-M",
    "minutes": 17.0,
    "level": "basic"
  },
  {
    "id": 9,
    "subject": "calculus",
    "topic": "замена переменной в интеграле",
    "lang": "ru",
    "videoId": "vrZU8eNEE9g",
    "minutes": 12.2,
    "level": "medium"
  },
  {
    "id": 10,
    "subject": "calculus",
    "topic": "ряд Тейлора",
    "lang": "ru",
    "videoId": "ctl1PWb6Xkg",
    "minutes": 13.6,
    "level": "medium"
  },
  {
    "id": 11,
    "subject": "calculus",
    "topic": "частные производные",
    "lang": "ru",
    "videoId": "6ARoQIBYizc",
    "minutes": 9.2,
    "level": "medium"
  },
  {
    "id": 30,
    "subject": "calculus",
    "topic": "Limits",
    "lang": "en",
    "videoId": "riXcZT2ICjA",
    "minutes": 11.5,
    "level": "basic"
  },
  {
    "id": 31,
    "subject": "calculus",
    "topic": "Derivatives",
    "lang": "en",
    "videoId": "-aTLjoDT1GQ",
    "minutes": 23.5,
    "level": "basic"
  },
  {
    "id": 32,
    "subject": "calculus",
    "topic": "Integration by substitution (u-substitution)",
    "lang": "en",
    "videoId": "sdYdnpYn-1o",
    "minutes": 21.6,
    "level": "medium"
  },
  {
    "id": 33,
    "subject": "calculus",
    "topic": "Taylor series",
    "lang": "en",
    "videoId": "3d6DsjIBzJ4",
    "minutes": 22.3,
    "level": "medium"
  },
  {
    "id": 34,
    "subject": "calculus",
    "topic": "Gradient and partial derivatives",
    "lang": "en",
    "videoId": "AXH9Xm6Rbfc",
    "minutes": 11.0,
    "level": "medium"
  },
  {
    "id": 35,
    "subject": "calculus",
    "topic": "Convergence of series (convergence tests)",
    "lang": "en",
    "videoId": "0wefqjpQyKM",
    "minutes": 12.2,
    "level": "advanced"
  },
  {
    "id": 13,
    "subject": "discrete_math",
    "topic": "основы комбинаторики",
    "lang": "ru",
    "videoId": "3KIz8d_IG3I",
    "minutes": 7.5,
    "level": "basic"
  },
  {
    "id": 14,
    "subject": "discrete_math",
    "topic": "включения-исключения",
    "lang": "ru",
    "videoId": "rhNlnwEgf38",
    "minutes": 8.2,
    "level": "medium"
  },
  {
    "id": 15,
    "subject": "discrete_math",
    "topic": "основы теории графов",
    "lang": "ru",
    "videoId": "fCfPjm8u89U",
    "minutes": 16.0,
    "level": "basic"
  },
  {
    "id": 16,
    "subject": "discrete_math",
    "topic": "эйлеровы пути",
    "lang": "ru",
    "videoId": "g0AYI3Kr4hM",
    "minutes": 13.1,
    "level": "medium"
  },
  {
    "id": 17,
    "subject": "discrete_math",
    "topic": "булевы функции",
    "lang": "ru",
    "videoId": "Ow3IM-Ehyhc",
    "minutes": 10.4,
    "level": "basic"
  },
  {
    "id": 36,
    "subject": "discrete_math",
    "topic": "Basics of combinatorics / Counting principles",
    "lang": "en",
    "videoId": "XJnIdRXUi7A",
    "minutes": 17.7,
    "level": "basic"
  },
  {
    "id": 37,
    "subject": "discrete_math",
    "topic": "Principle of inclusion-exclusion",
    "lang": "en",
    "videoId": "GS7dIWA6Hpo",
    "minutes": 18.1,
    "level": "medium"
  },
  {
    "id": 38,
    "subject": "discrete_math",
    "topic": "Introduction to graph theory",
    "lang": "en",
    "videoId": "LFKZLXVO-Dg",
    "minutes": 16.4,
    "level": "basic"
  },
  {
    "id": 39,
    "subject": "discrete_math",
    "topic": "Eulerian paths and circuits",
    "lang": "en",
    "videoId": "2bD80pSg_mg",
    "minutes": 10.3,
    "level": "medium"
  },
  {
    "id": 40,
    "subject": "discrete_math",
    "topic": "Boolean algebra",
    "lang": "en",
    "videoId": "EPJf4owqwdA",
    "minutes": 14.9,
    "level": "basic"
  },
  {
    "id": 41,
    "subject": "discrete_math",
    "topic": "Recurrence relations",
    "lang": "en",
    "videoId": "eAaP4XaB8hM",
    "minutes": 15.4,
    "level": "advanced"
  },
  {
    "id": 18,
    "subject": "probability",
    "topic": "основы теории вероятностей",
    "lang": "ru",
    "videoId": "_dXEMtdD550",
    "minutes": 9.1,
    "level": "basic"
  },
  {
    "id": 19,
    "subject": "probability",
    "topic": "условная вероятность и формула Байеса",
    "lang": "ru",
    "videoId": "LYTGddixYfw",
    "minutes": 6.1,
    "level": "medium"
  },
  {
    "id": 22,
    "subject": "probability",
    "topic": "биномиальное распределение",
    "lang": "ru",
    "videoId": "AHxI7s1QMN8",
    "minutes": 5.7,
    "level": "basic"
  },
  {
    "id": 23,
    "subject": "probability",
    "topic": "центральная предельная теорема",
    "lang": "ru",
    "videoId": "fAm7TYmaIvs",
    "minutes": 13.9,
    "level": "advanced"
  },
  {
    "id": 42,
    "subject": "probability",
    "topic": "Basics of probability",
    "lang": "en",
    "videoId": "SkidyDQuupA",
    "minutes": 17.0,
    "level": "basic"
  },
  {
    "id": 44,
    "subject": "probability",
    "topic": "Independent events in probability",
    "lang": "en",
    "videoId": "lWAdPyvm400",
    "minutes": 10.2,
    "level": "medium"
  },
  {
    "id": 45,
    "subject": "probability",
    "topic": "Random variables and expected value",
    "lang": "en",
    "videoId": "OvTEhNL96v0",
    "minutes": 8.0,
    "level": "medium"
  },
  {
    "id": 46,
    "subject": "probability",
    "topic": "Binomial distribution",
    "lang": "en",
    "videoId": "3PWKQiLK41M",
    "minutes": 20.5,
    "level": "basic"
  },
  {
    "id": 47,
    "subject": "probability",
    "topic": "Central Limit Theorem and Law of Large Numbers",
    "lang": "en",
    "videoId": "zeJD6dqJ5lo",
    "minutes": 31.3,
    "level": "advanced"
  }
];

const STOP_WORDS = new Set(["the", "of", "and", "in", "a", "и", "в", "на", "о", "по"]);
export function normalizeTokens(value: string): string[] {
  return value.toLowerCase().replace(/ё/g, "е").replace(/[^\p{L}\p{N}\s]/gu, " ").trim().split(/\s+/).filter((token) => token && !STOP_WORDS.has(token));
}
export const SYNONYMS = [
  ["матрица", "matrix", "matrices"], ["умножение", "multiplication", "product"], ["определитель", "determinant"],
  ["собственные", "eigen", "eigenvalues", "eigenvectors"], ["вектор", "vector", "vectors"], ["базис", "basis"],
  ["предел", "limit", "limits"], ["производная", "derivative", "derivatives"], ["интеграл", "integral", "integration"],
  ["ряд", "series"], ["тейлор", "taylor"], ["вероятность", "probability"], ["комбинаторика", "combinatorics", "counting"],
  ["граф", "graph"], ["булев", "boolean"], ["рекуррентный", "recurrence"], ["гаусс", "gauss", "gaussian"],
  ["дисперсия", "variance"], ["распределение", "distribution"], ["бином", "binomial"], ["байес", "bayes"],
  ["математическое", "expected"], ["ожидание", "value"],
] as const;
function prefixMatch(a: string, b: string): boolean {
  return Math.min(a.length, b.length) >= 4 && (a.startsWith(b) || b.startsWith(a));
}
export function levenshtein(a: string, b: string): number {
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) current[j] = Math.min((current[j - 1] ?? 0) + 1, (previous[j] ?? 0) + 1, (previous[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1));
    previous = current;
  }
  return previous[b.length] ?? a.length;
}
function baseMatch(a: string, b: string): boolean {
  if (a === b || prefixMatch(a, b)) return true;
  if (Math.min(a.length, b.length) < 3) return false;
  return levenshtein(a, b) <= (Math.max(a.length, b.length) <= 6 ? 1 : 2);
}
function tokensMatch(a: string, b: string): boolean {
  if (baseMatch(a, b)) return true;
  return SYNONYMS.some((group) => group.some((word) => baseMatch(a, word)) && group.some((word) => baseMatch(b, word)));
}
export function scoreCatalog(query: string, video: CatalogVideo): number {
  const tokens = normalizeTokens(query);
  if (!tokens.length) return 0;
  const topic = normalizeTokens(video.topic);
  const subject = normalizeTokens(SUBJECT_NAMES[video.subject]);
  return tokens.reduce((sum, token) => sum + (topic.some((word) => tokensMatch(token, word)) ? 1 : subject.some((word) => tokensMatch(token, word)) ? 0.35 : 0), 0) / tokens.length;
}
const LEVEL_ORDER = { basic: 0, medium: 1, advanced: 2 };
export interface CatalogSearch { kind: "strong" | "partial" | "none"; videos: CatalogVideo[]; related: CatalogVideo[] }
export function catalogSubjects(language: UiLanguage): { subject: Subject; topics: CatalogVideo[] }[] {
  const preferred = language === "en" ? "en" : "ru";
  return [...new Set(CATALOG.map((video) => video.subject))].map((subject) => ({
    subject,
    topics: CATALOG.filter((video) => video.subject === subject && video.lang === preferred),
  }));
}
export function searchCatalog(query: string, interfaceLang: UiLanguage): CatalogSearch {
  const preferred = interfaceLang === "en" ? "en" : "ru";
  const scored = CATALOG.map((video) => ({ video, score: scoreCatalog(query, video) }));
  const compare = (a: typeof scored[number], b: typeof scored[number]) => Number(b.video.lang === preferred) - Number(a.video.lang === preferred) || b.score - a.score || LEVEL_ORDER[a.video.level] - LEVEL_ORDER[b.video.level] || a.video.id - b.video.id;
  const strong = scored.filter((item) => item.score >= 0.6).sort(compare);
  if (strong.length) return { kind: "strong", videos: strong.slice(0, 3).map((item) => item.video), related: [] };
  const partial = scored.filter((item) => item.score >= 0.3).sort(compare);
  if (partial.length) return { kind: "partial", videos: partial.slice(0, 4).map((item) => item.video), related: [] };
  const positive = scored.filter((item) => item.score > 0).sort((a, b) => b.score - a.score || compare(a, b));
  const related = positive.length ? positive.slice(0, 4).map((item) => item.video) : catalogSubjects(interfaceLang).flatMap(({ topics }) => [...topics].sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level] || a.id - b.id).slice(0, 1));
  return { kind: "none", videos: [], related };
}
export function catalogToVideo(video: CatalogVideo): VideoResult {
  return { video_id: video.videoId, title: video.topic, channel: video.subject, duration_min: video.minutes, subject: video.subject, lang: video.lang, level: video.level };
}
