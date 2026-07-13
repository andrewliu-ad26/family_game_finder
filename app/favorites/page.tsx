import type { Metadata } from "next";
import { FavoritesView } from "@/components/FavoritesView";
import { games } from "@/lib/games";

export const metadata: Metadata = { title: "Favorite games" };
export default function FavoritesPage() { return <main className="page-main"><section className="page-banner"><div className="shell"><p className="eyebrow">Your game shelf</p><h1>Favorite games</h1><p>Saved privately in this browser—no account needed.</p></div></section><section className="section shell"><FavoritesView games={games} /></section></main>; }
