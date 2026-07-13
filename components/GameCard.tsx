import Link from "next/link";
import type { Game } from "@/lib/types";
import { labelFor, ui, type Locale } from "@/lib/i18n";
import { FavoriteButton } from "./FavoriteButton";

export function GameCard({ game, reasons, relaxed, locale = "en" }: { game: Game; reasons?: string[]; relaxed?: string[]; locale?: Locale }) {
  const copy = ui[locale];
  return (
    <article className="game-card">
      <div className="card-top"><span className={`category-pill ${game.categories[0]}`}>{labelFor(locale, game.categories[0])}</span><FavoriteButton slug={game.slug} locale={locale} /></div>
      <h2><Link href={`/games/${game.slug}`}>{game.title}</Link></h2>
      <p>{game.summary}</p>
      {reasons?.length ? <p className="match-reason"><span aria-hidden="true">✓</span> {reasons.join(" ")}</p> : null}
      {relaxed?.length ? <p className="relaxed-note">{copy.flexible} {relaxed.join(", ")}</p> : null}
      <dl className="game-facts">
        <div><dt>{copy.players}</dt><dd>{game.minPlayers}–{game.maxPlayers ?? copy.any}</dd></div>
        <div><dt>{copy.ages}</dt><dd>{game.minAge}+</dd></div>
        <div><dt>{copy.time}</dt><dd>{game.durationMinutes.min}–{game.durationMinutes.max} min</dd></div>
        <div><dt>{copy.place}</dt><dd>{game.settings.map((setting) => labelFor(locale, setting)).join(" / ")}</dd></div>
      </dl>
      <div className="card-footer"><span>{game.equipment.length ? `${labelFor(locale, game.equipmentLevel)} ${copy.suppliesSuffix}` : copy.noSupplies}</span><Link href={`/games/${game.slug}`} className="text-link">{copy.viewGame} <span aria-hidden="true">→</span></Link></div>
    </article>
  );
}
