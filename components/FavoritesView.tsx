"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Game } from "@/lib/types";
import { GameCard } from "./GameCard";

export function FavoritesView({ games }: { games: Game[] }) {
  const [slugs, setSlugs] = useState<string[] | null>(null);
  useEffect(() => {
    const read = () => { try { setSlugs(JSON.parse(localStorage.getItem("family-game-favorites") || "[]")); } catch { setSlugs([]); } };
    read(); window.addEventListener("favorites-changed", read); return () => window.removeEventListener("favorites-changed", read);
  }, []);
  if (slugs === null) return <p role="status">Loading your saved games…</p>;
  const saved = games.filter((game) => slugs.includes(game.slug));
  if (!saved.length) return <div className="empty-state"><span aria-hidden="true">♡</span><h2>No favorites yet</h2><p>Tap the heart on any game to keep it handy on this device.</p><Link className="button primary-button" href="/games">Browse games</Link></div>;
  return <div className="cards-grid">{saved.map((game) => <GameCard game={game} key={game.id} />)}</div>;
}
