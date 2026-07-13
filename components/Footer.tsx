import Link from "next/link";
import { getLocale } from "@/lib/server-locale";
import { ui } from "@/lib/i18n";

export async function Footer() {
  const copy = ui[await getLocale()];
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div><strong>Family Game Finder</strong><p>{copy.footerText}</p></div>
        <div className="footer-links"><Link href="/games">{copy.allGames}</Link><Link href="/favorites">{copy.favorites}</Link><Link href="/about">{copy.safetyPrivacy}</Link></div>
        <p className="fine-print">{copy.finePrint}</p>
      </div>
    </footer>
  );
}
