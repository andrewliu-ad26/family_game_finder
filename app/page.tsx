import Link from "next/link";
import { FinderForm } from "@/components/FinderForm";
import { GameCard } from "@/components/GameCard";
import { games } from "@/lib/games";
import { getLocale } from "@/lib/server-locale";
import { localizeGames } from "@/lib/game-translations";
import { ui } from "@/lib/i18n";

export default async function Home() {
  const locale = await getLocale();
  const copy = ui[locale];
  const collections = [
    { icon: "☂", title: copy.collectionRain, text: copy.collectionRainText, href: "/games?players=4&minAge=5&maxAge=10&setting=indoor" },
    { icon: "✦", title: copy.collectionNo, text: copy.collectionNoText, href: "/games?players=4&minAge=5&maxAge=10&setting=either&equipmentLevel=none" },
    { icon: "↔", title: copy.collectionMixed, text: copy.collectionMixedText, href: "/games?players=5&minAge=4&maxAge=11&setting=either" },
    { icon: "⚡", title: copy.collectionEnergy, text: copy.collectionEnergyText, href: "/games?players=4&minAge=5&maxAge=12&setting=either&category=active&activityLevel=high" },
  ];
  const featured = localizeGames(games.slice(0, 3), locale);
  return (
    <main>
      <section className="hero">
        <div className="shell hero-layout">
          <div className="hero-copy"><p className="eyebrow">{copy.eyebrow}</p><h1>{copy.heroTitleBefore} <em>{copy.heroTitleAccent}</em> {copy.heroTitleAfter}</h1><p>{copy.heroText}</p>
            <div className="trust-row"><span>✓ {copy.trust1}</span><span>✓ {copy.trust2}</span><span>✓ {copy.trust3}</span></div>
          </div>
          <FinderForm locale={locale} />
        </div>
        <div className="shape shape-one" aria-hidden="true"></div><div className="shape shape-two" aria-hidden="true"></div>
      </section>

      <section className="section shell" aria-labelledby="popular-heading">
        <div className="section-heading"><div><p className="eyebrow">{copy.chooseMoment}</p><h2 id="popular-heading">{copy.popularWays}</h2></div><Link href="/games" className="text-link">{copy.browseAll} →</Link></div>
        <div className="collection-grid">{collections.map((item) => <Link className="collection-card" href={item.href} key={item.title}><span className="collection-icon" aria-hidden="true">{item.icon}</span><strong>{item.title}</strong><span>{item.text}</span><b aria-hidden="true">→</b></Link>)}</div>
      </section>

      <section className="section featured-section"><div className="shell"><div className="section-heading"><div><p className="eyebrow">{copy.readyNow}</p><h2>{copy.familyFavorites}</h2></div></div><div className="cards-grid">{featured.map((game) => <GameCard game={game} locale={locale} key={game.id} />)}</div></div></section>

      <section className="how-section shell"><div><p className="eyebrow">{copy.realLife}</p><h2>{copy.howTitle}</h2></div><ol><li><span>1</span><div><strong>{copy.step1}</strong><p>{copy.step1Text}</p></div></li><li><span>2</span><div><strong>{copy.step2}</strong><p>{copy.step2Text}</p></div></li><li><span>3</span><div><strong>{copy.step3}</strong><p>{copy.step3Text}</p></div></li></ol></section>
    </main>
  );
}
