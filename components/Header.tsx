import Link from "next/link";
import { LanguageSelector } from "./LanguageSelector";
import { getLocale } from "@/lib/server-locale";
import { ui } from "@/lib/i18n";

export async function Header() {
  const locale = await getLocale();
  const copy = ui[locale];
  return (
    <header className="site-header">
      <div className="shell nav-wrap">
        <Link href="/" className="brand" aria-label={copy.homeLabel}>
          <span className="brand-mark" aria-hidden="true">★</span>
          <span>Family Game Finder</span>
        </Link>
        <nav aria-label={copy.browse}>
          <Link href="/games">{copy.browse}</Link>
          <Link href="/favorites">{copy.favorites}</Link>
          <Link href="/about">{copy.about}</Link>
          <LanguageSelector locale={locale} label={copy.language} />
        </nav>
      </div>
    </header>
  );
}
