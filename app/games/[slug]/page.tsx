import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FavoriteButton } from "@/components/FavoriteButton";
import { GameCard } from "@/components/GameCard";
import { games, getGame } from "@/lib/games";
import { getLocale } from "@/lib/server-locale";
import { localizeGame } from "@/lib/game-translations";
import { labelFor, ui } from "@/lib/i18n";

export function generateStaticParams() { return games.map((game) => ({ slug: game.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const original = getGame((await params).slug); const game = original ? localizeGame(original, await getLocale()) : undefined; return game ? { title: game.title, description: game.summary } : {}; }

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const original = getGame((await params).slug); if (!original) notFound();
  const locale = await getLocale(); const copy = ui[locale]; const game = localizeGame(original, locale);
  const similar = games.filter((item) => item.id !== game.id && item.categories.some((category) => game.categories.includes(category))).slice(0, 3).map((item) => localizeGame(item, locale));
  return <main className="page-main game-detail"><section className="detail-hero"><div className="shell"><Link className="back-link" href="/games">← {copy.backGames}</Link><div className="detail-title-row"><div><span className={`category-pill ${game.categories[0]}`}>{labelFor(locale, game.categories[0])}</span><h1>{game.title}</h1><p>{game.summary}</p></div><FavoriteButton slug={game.slug} showLabel locale={locale} /></div>
    <dl className="detail-facts"><div><dt>{copy.players}</dt><dd>{game.minPlayers}–{game.maxPlayers ?? copy.any}</dd></div><div><dt>{copy.ages}</dt><dd>{game.minAge}+</dd></div><div><dt>{copy.time}</dt><dd>{game.durationMinutes.min}–{game.durationMinutes.max} min</dd></div><div><dt>{copy.place}</dt><dd>{game.settings.map((setting) => labelFor(locale, setting)).join(" / ")}</dd></div><div><dt>{copy.energy}</dt><dd>{labelFor(locale, game.activityLevel)}</dd></div><div><dt>{copy.prep}</dt><dd>{game.preparationMinutes} min</dd></div></dl></div></section>
    {locale !== "en" && <div className="shell language-note" role="note">{copy.detailsLanguageNote}</div>}
    <div className="shell instructions-layout"><article className="instructions"><section><p className="section-number">01</p><h2>{copy.whatNeed}</h2>{game.equipment.length ? <ul>{game.equipment.map((item) => <li key={item}>{item}</li>)}</ul> : <p className="no-supplies">{copy.nothingNeeded}</p>}</section><section><p className="section-number">02</p><h2>{copy.beforeStart}</h2><ol>{game.setup.map((step) => <li key={step}>{step}</li>)}</ol></section><section className="play-section"><p className="section-number">03</p><h2>{copy.howPlay}</h2><ol className="play-steps">{game.instructions.map((step, i) => <li key={step}><span>{i + 1}</span><p>{step}</p></li>)}</ol></section><section><p className="section-number">04</p><h2>{copy.rules}</h2><ul>{game.rules.map((rule) => <li key={rule}>{rule}</li>)}</ul><div className="ending-box"><strong>{copy.howEnds}</strong><p>{game.ending}</p></div></section><section><p className="section-number">05</p><h2>{copy.makeOwn}</h2><div className="variation-grid">{game.variations.map((variation) => <div key={variation.title}><strong>{variation.title}</strong><p>{variation.description}</p></div>)}</div></section></article>
      <aside className="safety-card"><span aria-hidden="true">♡</span><h2>{copy.playSafely}</h2><ul>{game.safetyNotes.map((note) => <li key={note}>{note}</li>)}</ul><p>{copy.adultFirst}</p><button className="print-button" onClick={undefined}>{copy.print}</button></aside></div>
    <section className="section shell"><div className="section-heading"><div><p className="eyebrow">{copy.keepPlaying}</p><h2>{copy.similarGames}</h2></div></div><div className="cards-grid">{similar.map((item) => <GameCard game={item} locale={locale} key={item.id} />)}</div></section></main>;
}
