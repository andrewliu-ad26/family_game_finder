import type { Game, Recommendation, SearchCriteria } from "./types";

const levelValue = { low: 1, medium: 2, high: 3 } as const;
const equipmentValue = { none: 0, household: 1, special: 2 } as const;

function hardEligible(game: Game, criteria: SearchCriteria) {
  if (criteria.players < game.minPlayers || (game.maxPlayers !== null && criteria.players > game.maxPlayers)) return false;
  if (criteria.minAge < game.minAge || (game.maxAge !== null && criteria.maxAge > game.maxAge)) return false;
  if (criteria.setting !== "either" && !game.settings.includes(criteria.setting)) return false;
  if (criteria.accessibility && !game.accessibilityTags.includes(criteria.accessibility)) return false;
  return true;
}

function scoreGame(game: Game, criteria: SearchCriteria): Recommendation {
  let score = 30;
  const reasons: string[] = [];
  const relaxed: string[] = [];
  const ageSpan = criteria.maxAge - criteria.minAge;
  if (ageSpan >= 3 && game.mixedAgeSuitability === "high") score += 6;
  if (criteria.category) {
    if (game.categories.includes(criteria.category)) score += 20;
    else relaxed.push(`game type: ${criteria.category}`);
  }
  if (criteria.maxDuration) {
    if (game.durationMinutes.min <= criteria.maxDuration) score += 15;
    else relaxed.push(`time limit: ${criteria.maxDuration} minutes`);
  }
  if (criteria.equipmentLevel) {
    if (equipmentValue[game.equipmentLevel] <= equipmentValue[criteria.equipmentLevel]) score += 10;
    else relaxed.push("available supplies");
  }
  if (criteria.activityLevel) {
    const distance = Math.abs(levelValue[game.activityLevel] - levelValue[criteria.activityLevel]);
    score += distance === 0 ? 10 : distance === 1 ? 4 : 0;
    if (distance > 0) relaxed.push(`activity level: ${criteria.activityLevel}`);
  }
  if (criteria.space) {
    if (levelValue[game.spaceRequired] <= levelValue[criteria.space]) score += 5;
    else relaxed.push(`space: ${criteria.space}`);
  }
  if (criteria.playStyle) {
    if (game.playStyle === criteria.playStyle || game.playStyle === "either") score += 5;
    else relaxed.push(`play style: ${criteria.playStyle}`);
  }
  score += game.quality;

  reasons.push(`Fits ${criteria.players} players, ages ${criteria.minAge}${criteria.maxAge !== criteria.minAge ? `–${criteria.maxAge}` : ""}.`);
  if (game.equipmentLevel === "none") reasons.push("Needs no supplies.");
  else if (criteria.maxDuration && game.durationMinutes.min <= criteria.maxDuration) reasons.push(`Fits within ${criteria.maxDuration} minutes.`);
  else reasons.push(`${game.settings.join(" or ")} play with ${game.equipmentLevel} supplies.`);
  return { game, score, reasons: reasons.slice(0, 2), relaxed };
}

export function recommendGames(games: Game[], criteria: SearchCriteria): Recommendation[] {
  return games
    .filter((game) => hardEligible(game, criteria))
    .map((game) => scoreGame(game, criteria))
    .sort((a, b) => b.score - a.score || a.game.title.localeCompare(b.game.title));
}

export function getFallbackNote(results: Recommendation[]) {
  if (!results.length) return "No safe matches fit this group yet. Try changing the setting or widening the age range—player and age safety rules were not relaxed.";
  const exact = results.filter((result) => result.relaxed.length === 0).length;
  if (exact >= 3) return null;
  return `We found ${exact} exact ${exact === 1 ? "match" : "matches"}. Other ideas keep your group, ages, setting, and accessibility needs fixed while relaxing optional preferences.`;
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
