import type { Game, Recommendation, SearchCriteria } from "./types";
import { format, labelFor, ui, type Locale } from "./i18n";

const levelValue = { low: 1, medium: 2, high: 3 } as const;
const spaceValue = { small: 1, medium: 2, large: 3 } as const;
const equipmentValue = { none: 0, household: 1, special: 2 } as const;

function hardEligible(game: Game, criteria: SearchCriteria) {
  if (criteria.players < game.minPlayers || (game.maxPlayers !== null && criteria.players > game.maxPlayers)) return false;
  if (criteria.minAge < game.minAge || (game.maxAge !== null && criteria.maxAge > game.maxAge)) return false;
  if (criteria.setting !== "either" && !game.settings.includes(criteria.setting)) return false;
  if (criteria.accessibility && !game.accessibilityTags.includes(criteria.accessibility)) return false;
  return true;
}

function scoreGame(game: Game, criteria: SearchCriteria, locale: Locale): Recommendation {
  const copy = ui[locale];
  let score = 30;
  const reasons: string[] = [];
  const relaxed: string[] = [];
  const ageSpan = criteria.maxAge - criteria.minAge;
  if (ageSpan >= 3 && game.mixedAgeSuitability === "high") score += 6;
  if (criteria.category) {
    if (game.categories.includes(criteria.category)) score += 20;
    else relaxed.push(`${copy.mood}: ${labelFor(locale, criteria.category)}`);
  }
  if (criteria.maxDuration) {
    if (game.durationMinutes.min <= criteria.maxDuration) score += 15;
    else relaxed.push(`${copy.timeAvailable}: ${criteria.maxDuration}`);
  }
  if (criteria.equipmentLevel) {
    if (equipmentValue[game.equipmentLevel] <= equipmentValue[criteria.equipmentLevel]) score += 10;
    else relaxed.push(copy.supplies);
  }
  if (criteria.activityLevel) {
    const distance = Math.abs(levelValue[game.activityLevel] - levelValue[criteria.activityLevel]);
    score += distance === 0 ? 10 : distance === 1 ? 4 : 0;
    if (distance > 0) relaxed.push(`${copy.activity}: ${labelFor(locale, criteria.activityLevel)}`);
  }
  if (criteria.space) {
    if (spaceValue[game.spaceRequired] <= spaceValue[criteria.space]) score += 5;
    else relaxed.push(`${copy.place}: ${labelFor(locale, criteria.space)}`);
  }
  if (criteria.playStyle) {
    if (game.playStyle === criteria.playStyle || game.playStyle === "either") score += 5;
    else relaxed.push(`${copy.playStyle}: ${labelFor(locale, criteria.playStyle)}`);
  }
  score += game.quality;

  const ageLabel = `${criteria.minAge}${criteria.maxAge !== criteria.minAge ? `–${criteria.maxAge}` : ""}`;
  reasons.push(format(copy.fitsPlayers, { players: criteria.players, ages: ageLabel }));
  if (game.equipmentLevel === "none") reasons.push(copy.needsNoSupplies);
  else if (criteria.maxDuration && game.durationMinutes.min <= criteria.maxDuration) reasons.push(format(copy.fitsWithin, { minutes: criteria.maxDuration }));
  else reasons.push(`${game.settings.map((setting) => labelFor(locale, setting)).join(" / ")} · ${labelFor(locale, game.equipmentLevel)}`);
  return { game, score, reasons: reasons.slice(0, 2), relaxed };
}

export function recommendGames(games: Game[], criteria: SearchCriteria, locale: Locale = "en"): Recommendation[] {
  return games
    .filter((game) => hardEligible(game, criteria))
    .map((game) => scoreGame(game, criteria, locale))
    .sort((a, b) => b.score - a.score || a.game.title.localeCompare(b.game.title));
}

export function getFallbackNote(results: Recommendation[], locale: Locale = "en") {
  const copy = ui[locale];
  if (!results.length) return copy.exactNone;
  const exact = results.filter((result) => result.relaxed.length === 0).length;
  if (exact >= 3) return null;
  return format(copy.exactSome, { count: exact, word: exact === 1 ? copy.match : copy.matches });
}

export function parseCriteria(params: Record<string, string | string[] | undefined>): SearchCriteria {
  const value = (key: string) => Array.isArray(params[key]) ? params[key]?.[0] : params[key];
  const number = (key: string, fallback: number) => Number(value(key)) || fallback;
  return {
    players: Math.max(2, number("players", 4)),
    minAge: Math.max(2, number("minAge", 5)),
    maxAge: Math.max(2, number("maxAge", number("minAge", 10))),
    setting: (value("setting") as SearchCriteria["setting"]) || "either",
    category: value("category") as SearchCriteria["category"],
    maxDuration: value("maxDuration") ? number("maxDuration", 20) : undefined,
    equipmentLevel: value("equipmentLevel") as SearchCriteria["equipmentLevel"],
    activityLevel: value("activityLevel") as SearchCriteria["activityLevel"],
    space: value("space") as SearchCriteria["space"],
    playStyle: value("playStyle") as SearchCriteria["playStyle"],
    accessibility: value("accessibility") as SearchCriteria["accessibility"],
  };
}
