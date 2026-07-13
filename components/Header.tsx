import Link from "next/link";

export function Header() {
  return (
    <header className="site-header">
      <div className="shell nav-wrap">
        <Link href="/" className="brand" aria-label="Family Game Finder home">
          <span className="brand-mark" aria-hidden="true">★</span>
          <span>Family Game Finder</span>
        </Link>
        <nav aria-label="Primary navigation">
          <Link href="/games">Browse games</Link>
          <Link href="/favorites">Favorites</Link>
          <Link href="/about">About</Link>
        </nav>
      </div>
    </header>
  );
}
