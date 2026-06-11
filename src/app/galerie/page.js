const voitures = [
  {
    id: 1,
    nom: 'Ferrari 250 GTO',
    annee: 1963,
    pays: 'Italie',
    moteur: 'V12 — 3,0 L',
    puissance: '300 ch',
    description: 'Le Graal absolu des collectionneurs. Seulement 36 exemplaires produits.',
    couleur: '#B22222',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80',
  },
  {
    id: 2,
    nom: 'Porsche 356 Speedster',
    annee: 1955,
    pays: 'Allemagne',
    moteur: 'Flat-4 — 1,5 L',
    puissance: '70 ch',
    description: "La pureté mécanique à l'état brut. Un roadster qui a fondé la légende Porsche.",
    couleur: '#C8B97A',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
  },
  {
    id: 3,
    nom: 'Jaguar E-Type',
    annee: 1961,
    pays: 'Royaume-Uni',
    moteur: '6 cyl. en ligne — 3,8 L',
    puissance: '265 ch',
    description: 'Enzo Ferrari l\'a qualifiée de "la plus belle voiture jamais construite".',
    couleur: '#1a3a5c',
    image: 'https://images.unsplash.com/photo-1616788494707-ec28f08d05a1?w=800&q=80',
  },
  {
    id: 4,
    nom: 'Mercedes 300 SL Gullwing',
    annee: 1954,
    pays: 'Allemagne',
    moteur: '6 cyl. en ligne — 3,0 L',
    puissance: '215 ch',
    description: "Les portes papillon et l'injection directe — révolutionnaire pour l'époque.",
    couleur: '#C0C0C0',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
  },
  {
    id: 5,
    nom: 'Alfa Romeo Giulietta Spider',
    annee: 1956,
    pays: 'Italie',
    moteur: '4 cyl. — 1,3 L',
    puissance: '90 ch',
    description: "Pininfarina a dessiné chaque courbe. Une symphonie d'acier à ciel ouvert.",
    couleur: '#8B2218',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80',
  },
  {
    id: 6,
    nom: 'Ford Mustang Fastback',
    annee: 1968,
    pays: 'États-Unis',
    moteur: 'V8 — 6,4 L',
    puissance: '390 ch',
    description: "Rendu culte par Bullitt. L'incarnation du muscle car américain.",
    couleur: '#2c5f2e',
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80',
  },
];

export default function GaleriePage() {
  return (
    <>
      {/* EN-TÊTE */}
      <header className="page-header">
        <div className="container">
          <p className="eyebrow">Notre collection</p>
          <h1>La Galerie</h1>
          <div className="chrome-line" />
          <p className="page-desc">
            Six légendes. Six histoires. Six raisons de comprendre pourquoi
            certaines machines ne meurent jamais vraiment.
          </p>
        </div>
      </header>

      {/* GRILLE */}
      <section className="galerie-section">
        <div className="container">
          <div className="grille">
            {voitures.map((voiture) => (
              <article key={voiture.id} className="voiture-carte">
                <div className="voiture-image">
                  <img src={voiture.image} alt={voiture.nom} />
                  <div className="voiture-overlay">
                    <p>{voiture.description}</p>
                  </div>
                  <div className="couleur-bande" style={{ backgroundColor: voiture.couleur }} />
                </div>
                <div className="voiture-infos">
                  <div className="voiture-header">
                    <span className="voiture-annee">{voiture.annee}</span>
                    <span className="voiture-pays">{voiture.pays}</span>
                  </div>
                  <h3>{voiture.nom}</h3>
                  <p className="voiture-specs">
                    {voiture.moteur}
                    <span className="spec-sep">·</span>
                    {voiture.puissance}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}