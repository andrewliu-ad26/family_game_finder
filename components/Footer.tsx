import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div><strong>Family Game Finder</strong><p>Good ideas for real family moments.</p></div>
        <div className="footer-links"><Link href="/games">All games</Link><Link href="/favorites">Favorites</Link><Link href="/about">Safety & privacy</Link></div>
        <p className="fine-print">Always adapt activities to your family and supervise children appropriately.</p>
      </div>
    </footer>
  );
}
