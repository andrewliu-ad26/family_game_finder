import type { Metadata } from "next";
import Link from "next/link";
import { FinderForm } from "@/components/FinderForm";
import { GameCard } from "@/components/GameCard";
import { games } from "@/lib/games";
import { getFallbackNote, parseCriteria, recommendGames } from "@/lib/recommend";

export const metadata: Metadata = { title: "Browse family games", description: "Browse and filter curated family games by group size, ages, setting, time, activity, and supplies." };

export default async function GamesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const criteria = parseCriteria(params);
  const results = recommendGames(games, criteria);
  const note = getFallbackNote(results);
  return <main className="page-main"><section className="page-banner"><div className="shell"><p className="eyebrow">Your game shelf</p><h1>{results.length} ideas for {criteria.players} players, ages {criteria.minAge}{criteria.maxAge !== criteria.minAge ? `–${criteria.maxAge}` : ""}</h1><p>{criteria.setting === "either" ? "Indoor or outdoor" : criteria.setting} games, ranked for your family.</p></div></section>
    <div className="shell results-layout"><aside><FinderForm compact defaults={criteria as unknown as Record<string, string | number | undefined>} /></aside><section aria-labelledby="results-title"><div className="results-header"><div><h2 id="results-title">Best matches</h2><p aria-live="polite">Safety rules stay fixed; optional preferences shape the order.</p></div></div>{note && <div className="notice" role="status"><strong>Here’s what we found</strong><p>{note}</p></div>}{results.length ? <div className="cards-grid results-grid">{results.map(({ game, reasons, relaxed }) => <GameCard key={game.id} game={game} reasons={reasons} relaxed={relaxed} />)}</div> : <div className="empty-state"><span aria-hidden="true">⌁</span><h2>Let’s widen the search</h2><p>{note}</p><Link className="button primary-button" href="/games?players=4&minAge=5&maxAge=10&setting=either">Reset filters</Link></div>}</section></div></main>;
}
