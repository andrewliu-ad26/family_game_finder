import Link from "next/link";
import { FinderForm } from "@/components/FinderForm";
import { GameCard } from "@/components/GameCard";
import { games } from "@/lib/games";

const collections = [
  { icon: "☂", title: "Rainy day", text: "Indoor fun that saves the afternoon", href: "/games?players=4&minAge=5&maxAge=10&setting=indoor" },
  { icon: "✦", title: "No supplies", text: "Start playing with what you have: people", href: "/games?players=4&minAge=5&maxAge=10&setting=either&equipmentLevel=none" },
  { icon: "↔", title: "Mixed ages", text: "Ideas that help everyone join in", href: "/games?players=5&minAge=4&maxAge=11&setting=either" },
  { icon: "⚡", title: "Burn some energy", text: "Move, laugh, and reset together", href: "/games?players=4&minAge=5&maxAge=12&setting=either&category=active&activityLevel=high" },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="shell hero-layout">
          <div className="hero-copy"><p className="eyebrow">Less searching. More playing.</p><h1>Find a game <em>everyone</em> will enjoy.</h1><p>Tell us who’s playing and what kind of day you’re having. We’ll find simple, family-tested ideas that fit.</p>
            <div className="trust-row"><span>✓ Curated rules</span><span>✓ Age-aware matches</span><span>✓ Always free</span></div>
          </div>
          <FinderForm />
        </div>
        <div className="shape shape-one" aria-hidden="true"></div><div className="shape shape-two" aria-hidden="true"></div>
      </section>

      <section className="section shell" aria-labelledby="popular-heading">
        <div className="section-heading"><div><p className="eyebrow">Choose your moment</p><h2 id="popular-heading">Popular ways to play</h2></div><Link href="/games" className="text-link">Browse all games →</Link></div>
        <div className="collection-grid">{collections.map((item) => <Link className="collection-card" href={item.href} key={item.title}><span className="collection-icon" aria-hidden="true">{item.icon}</span><strong>{item.title}</strong><span>{item.text}</span><b aria-hidden="true">→</b></Link>)}</div>
      </section>

      <section className="section featured-section"><div className="shell"><div className="section-heading"><div><p className="eyebrow">Ready right now</p><h2>Family favorites</h2></div></div><div className="cards-grid">{games.slice(0, 3).map((game) => <GameCard game={game} key={game.id} />)}</div></div></section>

      <section className="how-section shell"><div><p className="eyebrow">Made for real life</p><h2>From “what should we do?” to playing in under a minute.</h2></div><ol><li><span>1</span><div><strong>Tell us the basics</strong><p>Group size, ages, and where you’re playing.</p></div></li><li><span>2</span><div><strong>Get thoughtful matches</strong><p>We rank only safe, compatible games and explain why.</p></div></li><li><span>3</span><div><strong>Start playing</strong><p>Clear setup, rules, variations, and safety notes.</p></div></li></ol></section>
    </main>
  );
}
