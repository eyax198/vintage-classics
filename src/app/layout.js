import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'Vintage Classics — Collection de Voitures',
  description: 'Une collection de voitures de collection et de légendes automobiles.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        {/* ── NAVIGATION ── */}
        <nav>
          <Link href="/" className="nav-logo">
            Vintage<span>Classics</span>
          </Link>
          <ul className="nav-links">
            <Link href="/">Accueil</Link>
            <Link href="/galerie">Galerie</Link>
            <Link href="/contact">Contact</Link>
          </ul>
        </nav>

        {/* ── CONTENU PRINCIPAL ── */}
        <main>{children}</main>

        {/* ── PIED DE PAGE ── */}
        <footer>
          <p>© 2025 VintageClassics — Tous droits réservés</p>
        </footer>
      </body>
    </html>
  );
}