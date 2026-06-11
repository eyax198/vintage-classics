import Link from 'next/link';

const faits = [
  { chiffre: '1886', label: 'Première voiture à moteur — Karl Benz' },
  { chiffre: '500+', label: 'Modèles mythiques dans notre collection' },
  { chiffre: '12',   label: "Pays d'origine représentés" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-inner">
          <p className="eyebrow">Collection Automobile</p>
          <h1 className="hero-title">
            L&apos;âge d&apos;or<br />
            <em>de l&apos;automobile</em>
          </h1>
          <p className="hero-sub">
            Des mécaniques d&apos;exception. Des carrosseries sculptées à la main.
            Des histoires gravées dans le chrome et l&apos;acier.
          </p>
          <Link href="/galerie" className="btn-primary">Voir la galerie</Link>
        </div>
        <div className="hero-rule" />
      </section>

      {/* CHIFFRES CLÉS */}
      <section className="chiffres">
        <div className="chiffres-grid">
          {faits.map((f) => (
            <div key={f.chiffre}>
              <span className="chiffre-valeur">{f.chiffre}</span>
              <span className="chiffre-label">{f.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* INTRO */}
      <section className="intro">
        <div className="intro-grid">
          <div className="intro-texte">
            <p className="eyebrow">Notre passion</p>
            <h2>Bien plus qu&apos;une voiture</h2>
            <div className="chrome-line" />
            <p>
              Chaque véhicule de collection raconte une époque — les années folles,
              l&apos;essor industriel d&apos;après-guerre, les rallyes mythiques et les
              carrossiers italiens qui sculptaient le métal comme de la pâte.
            </p>
            <p>
              VintageClassics rassemble ces témoins d&apos;une autre ère pour les passionnés
              qui savent lire l&apos;histoire dans un capot bombé ou une ligne de caisse parfaite.
            </p>
            <Link href="/galerie" className="btn-primary">Explorer la collection</Link>
          </div>

          <div className="carte-vedette">
            <div className="carte-badge">À la une</div>
            <div className="carte-annee-bg">1963</div>
            <h3>Ferrari 250 GTO</h3>
            <p className="carte-desc">
              Considérée comme la voiture de course la plus belle jamais construite,
              la 250 GTO est le Graal absolu des collectionneurs.
            </p>
            <span className="carte-tag">Italie · V12 · 3,0 L</span>
          </div>
        </div>
      </section>
    </>
  );
}