import type { Metadata } from "next";
import { FavoritesView } from "@/components/FavoritesView";
import { games } from "@/lib/games";
import { localizeGames } from "@/lib/game-translations";
import { getLocale } from "@/lib/server-locale";
import { ui } from "@/lib/i18n";

export const metadata: Metadata = { title: "Favorite games" };
export default async function FavoritesPage() { const locale = await getLocale(); const copy = ui[locale]; return <main className="page-main"><section className="page-banner"><div className="shell"><p className="eyebrow">{copy.gameShelf}</p><h1>{copy.favoriteTitle}</h1><p>{copy.favoriteText}</p></div></section><section className="section shell"><FavoritesView games={localizeGames(games, locale)} locale={locale} /></section></main>; }
