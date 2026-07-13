import Link from "next/link";
import type { Game } from "@/lib/types";
import { FavoriteButton } from "./FavoriteButton";

export function GameCard({ game, reasons, relaxed }: { game: Game; reasons?: string[]; relaxed?: string[] }) {
  return (
    <article className="game-card">
      <div className="card-top"><span className={`category-pill ${game.categories[0]}`}>{game.categories[0]}</span><FavoriteButton slug={game.slug} /></div>
      <h2><Link href={`/games/${game.slug}`}>{game.title}</Link></h2>
      <p>{game.summary}</p>
      {reasons?.length ? <p className="match-reason"><span aria-hidden="true">✓</span> {reasons.join(" ")}</p> : null}
      {relaxed?.length ? <p className="relaxed-note">Flexible on {relaxed.join(", ")}</p> : null}
      <dl className="game-facts">
        <div><dt>Players</dt><dd>{game.minPlayers}–{game.maxPlayers ?? "any"}</dd></div>
        <div><dt>Ages</dt><dd>{game.minAge}+</dd></div>
        <div><dt>Time</dt><dd>{game.durationMinutes.min}–{game.durationMinutes.max} min</dd></div>
        <div><dt>Place</dt><dd>{game.settings.join(" / ")}</dd></div>
      </dl>
      <div className="card-footer"><span>{game.equipment.length ? game.equipmentLevel + " supplies" : "No supplies"}</span><Link href={`/games/${game.slug}`} className="text-link">View game <span aria-hidden="true">→</span></Link></div>
    </article>
  );
}
