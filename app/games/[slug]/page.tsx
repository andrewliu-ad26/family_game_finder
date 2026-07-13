import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FavoriteButton } from "@/components/FavoriteButton";
import { GameCard } from "@/components/GameCard";
import { games, getGame } from "@/lib/games";

export function generateStaticParams() { return games.map((game) => ({ slug: game.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const game = getGame((await params).slug); return game ? { title: game.title, description: game.summary } : {}; }

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const game = getGame((await params).slug); if (!game) notFound();
  const similar = games.filter((item) => item.id !== game.id && item.categories.some((category) => game.categories.includes(category))).slice(0, 3);
  return <main className="page-main game-detail"><section className="detail-hero"><div className="shell"><Link className="back-link" href="/games">← Back to games</Link><div className="detail-title-row"><div><span className={`category-pill ${game.categories[0]}`}>{game.categories[0]}</span><h1>{game.title}</h1><p>{game.summary}</p></div><FavoriteButton slug={game.slug} showLabel /></div>
    <dl className="detail-facts"><div><dt>Players</dt><dd>{game.minPlayers}–{game.maxPlayers ?? "any"}</dd></div><div><dt>Ages</dt><dd>{game.minAge}+</dd></div><div><dt>Time</dt><dd>{game.durationMinutes.min}–{game.durationMinutes.max} min</dd></div><div><dt>Place</dt><dd>{game.settings.join(" or ")}</dd></div><div><dt>Energy</dt><dd>{game.activityLevel}</dd></div><div><dt>Prep</dt><dd>{game.preparationMinutes} min</dd></div></dl></div></section>
    <div className="shell instructions-layout"><article className="instructions"><section><p className="section-number">01</p><h2>What you need</h2>{game.equipment.length ? <ul>{game.equipment.map((item) => <li key={item}>{item}</li>)}</ul> : <p className="no-supplies">Nothing at all—just your players.</p>}</section><section><p className="section-number">02</p><h2>Before you start</h2><ol>{game.setup.map((step) => <li key={step}>{step}</li>)}</ol></section><section className="play-section"><p className="section-number">03</p><h2>How to play</h2><ol className="play-steps">{game.instructions.map((step, i) => <li key={step}><span>{i + 1}</span><p>{step}</p></li>)}</ol></section><section><p className="section-number">04</p><h2>Rules</h2><ul>{game.rules.map((rule) => <li key={rule}>{rule}</li>)}</ul><div className="ending-box"><strong>How it ends</strong><p>{game.ending}</p></div></section><section><p className="section-number">05</p><h2>Make it your own</h2><div className="variation-grid">{game.variations.map((variation) => <div key={variation.title}><strong>{variation.title}</strong><p>{variation.description}</p></div>)}</div></section></article>
      <aside className="safety-card"><span aria-hidden="true">♡</span><h2>Play safely</h2><ul>{game.safetyNotes.map((note) => <li key={note}>{note}</li>)}</ul><p>Adult judgment and supervision always come first.</p><button className="print-button" onClick={undefined}>Use your browser’s print option</button></aside></div>
    <section className="section shell"><div className="section-heading"><div><p className="eyebrow">Keep playing</p><h2>Similar games</h2></div></div><div className="cards-grid">{similar.map((item) => <GameCard game={item} key={item.id} />)}</div></section></main>;
}
