"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Game } from "@/lib/types";
import { ui, type Locale } from "@/lib/i18n";
import { GameCard } from "./GameCard";

export function FavoritesView({ games, locale = "en" }: { games: Game[]; locale?: Locale }) {
  const copy = ui[locale];
  const [slugs, setSlugs] = useState<string[] | null>(null);
  useEffect(() => {
    const read = () => { try { setSlugs(JSON.parse(localStorage.getItem("family-game-favorites") || "[]")); } catch { setSlugs([]); } };
    read(); window.addEventListener("favorites-changed", read); return () => window.removeEventListener("favorites-changed", read);
  }, []);
  if (slugs === null) return <p role="status">{copy.loadingFavorites}</p>;
  const saved = games.filter((game) => slugs.includes(game.slug));
  if (!saved.length) return <div className="empty-state"><span aria-hidden="true">♡</span><h2>{copy.noFavorites}</h2><p>{copy.noFavoritesText}</p><Link className="button primary-button" href="/games">{copy.browse}</Link></div>;
  return <div className="cards-grid">{saved.map((game) => <GameCard game={game} locale={locale} key={game.id} />)}</div>;
}
