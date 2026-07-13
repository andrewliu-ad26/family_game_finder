import type { Metadata } from "next";
import Link from "next/link";
import { FinderForm } from "@/components/FinderForm";
import { GameCard } from "@/components/GameCard";
import { games } from "@/lib/games";
import { getFallbackNote, parseCriteria, recommendGames } from "@/lib/recommend";
import { getLocale } from "@/lib/server-locale";
import { localizeGame } from "@/lib/game-translations";
import { labelFor, ui } from "@/lib/i18n";

export const metadata: Metadata = { title: "Browse family games", description: "Browse and filter curated family games by group size, ages, setting, time, activity, and supplies." };

export default async function GamesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const locale = await getLocale();
  const copy = ui[locale];
  const criteria = parseCriteria(params);
  const results = recommendGames(games, criteria, locale);
  const note = getFallbackNote(results, locale);
  const ageLabel = `${criteria.minAge}${criteria.maxAge !== criteria.minAge ? `–${criteria.maxAge}` : ""}`;
  return <main className="page-main"><section className="page-banner"><div className="shell"><p className="eyebrow">{copy.gameShelf}</p><h1>{results.length} {copy.ideasFor} {criteria.players} {copy.players.toLowerCase()}, {copy.ages} {ageLabel}</h1><p>{criteria.setting === "either" ? copy.indoorOrOutdoor : labelFor(locale, criteria.setting)} {copy.ranked}</p></div></section>
    <div className="shell results-layout"><aside><FinderForm compact locale={locale} defaults={criteria as unknown as Record<string, string | number | undefined>} /></aside><section aria-labelledby="results-title"><div className="results-header"><div><h2 id="results-title">{copy.bestMatches}</h2><p aria-live="polite">{copy.safetyFixed}</p></div></div>{note && <div className="notice" role="status"><strong>{copy.found}</strong><p>{note}</p></div>}{results.length ? <div className="cards-grid results-grid">{results.map(({ game, reasons, relaxed }) => <GameCard key={game.id} game={localizeGame(game, locale)} locale={locale} reasons={reasons} relaxed={relaxed} />)}</div> : <div className="empty-state"><span aria-hidden="true">⌁</span><h2>{copy.widen}</h2><p>{note}</p><Link className="button primary-button" href="/games?players=4&minAge=5&maxAge=10&setting=either">{copy.reset}</Link></div>}</section></div></main>;
}
