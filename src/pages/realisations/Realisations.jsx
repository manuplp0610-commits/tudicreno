import { Link } from "react-router-dom";
import "./realisations.css";

export default function Realisations() {
  return (
    <main className="realisations-page">
      {/* HERO */}
      <section className="realisations-hero">
        <span className="services-eyebrow">NOS RÉALISATIONS</span>

        <h1>
          Des projets concrets,
          <span> des espaces transformés.</span>
        </h1>

        <p>
          Découvrez quelques exemples de nos réalisations. Chaque projet reflète
          notre engagement, notre savoir-faire et notre attention portée aux
          détails.
        </p>
      </section>

      {/* NAVIGATION CATEGORIES */}
      <nav className="realisations-nav">
        <a href="#toutes">Toutes les réalisations</a>
        <a href="#interieur">Rénovation intérieure</a>
        <a href="#exterieur">Rénovation extérieure</a>
        <a href="#travaux">Travaux spécifiques</a>
      </nav>

      {/* TOUTES LES REALISATIONS */}
      <section className="realisations-gallery" id="toutes">
        <div className="realisations-section-header">
          <div>
            <span className="services-eyebrow">NOTRE SAVOIR-FAIRE</span>
            <h2>Nos réalisations</h2>
          </div>

          <p>
            Des transformations pensées pour améliorer le confort et valoriser
            chaque espace.
          </p>
        </div>

        {/* RENOVATION INTERIEURE */}
        <div className="realisations-category" id="interieur">
          <div className="category-heading">
            <h3>Rénovation intérieure</h3>
            <span>01 — 04</span>
          </div>

          <div className="realisations-grid">
            <article className="realisation-card">
              <div className="realisation-image">
                <img
                  src="/images/realisation-salon.jpg"
                  alt="Rénovation complète d'un salon"
                />
                <span className="realisation-tag">Rénovation complète</span>
              </div>

              <div className="realisation-info">
                <div>
                  <h4>Transformation d'un espace de vie</h4>
                  <p>Rénovation intérieure</p>
                </div>
                <span>01</span>
              </div>
            </article>

            <article className="realisation-card">
              <div className="realisation-image">
                <img
                  src="/images/realisation-cuisine.jpg"
                  alt="Rénovation d'une cuisine"
                />
                <span className="realisation-tag">Cuisine</span>
              </div>

              <div className="realisation-info">
                <div>
                  <h4>Modernisation d'une cuisine</h4>
                  <p>Aménagement intérieur</p>
                </div>
                <span>02</span>
              </div>
            </article>

            <article className="realisation-card">
              <div className="realisation-image">
                <img
                  src="/images/realisation-salle-de-bain.jpg"
                  alt="Rénovation d'une salle de bain"
                />
                <span className="realisation-tag">Salle de bain</span>
              </div>

              <div className="realisation-info">
                <div>
                  <h4>Rénovation d'une salle de bain</h4>
                  <p>Carrelage et finitions</p>
                </div>
                <span>03</span>
              </div>
            </article>

            <article className="realisation-card">
              <div className="realisation-image">
                <img
                  src="/images/realisation-interieur.jpg"
                  alt="Travaux de rénovation intérieure"
                />
                <span className="realisation-tag">Aménagement</span>
              </div>

              <div className="realisation-info">
                <div>
                  <h4>Réaménagement intérieur</h4>
                  <p>Cloisons et peinture</p>
                </div>
                <span>04</span>
              </div>
            </article>
          </div>
        </div>

        {/* RENOVATION EXTERIEURE */}
        <div className="realisations-category" id="exterieur">
          <div className="category-heading">
            <h3>Rénovation extérieure</h3>
            <span>05 — 06</span>
          </div>

          <div className="realisations-grid">
            <article className="realisation-card">
              <div className="realisation-image">
                <img
                  src="/images/realisation-facade.jpg"
                  alt="Rénovation d'une façade"
                />
                <span className="realisation-tag">Façade</span>
              </div>

              <div className="realisation-info">
                <div>
                  <h4>Rénovation d'une façade</h4>
                  <p>Travaux extérieurs</p>
                </div>
                <span>05</span>
              </div>
            </article>

            <article className="realisation-card">
              <div className="realisation-image">
                <img
                  src="/images/realisation-toiture.jpg"
                  alt="Travaux de rénovation de toiture"
                />
                <span className="realisation-tag">Toiture</span>
              </div>

              <div className="realisation-info">
                <div>
                  <h4>Rénovation de toiture</h4>
                  <p>Travaux de couverture</p>
                </div>
                <span>06</span>
              </div>
            </article>
          </div>
        </div>

        {/* TRAVAUX SPECIFIQUES */}
        <div className="realisations-category" id="travaux">
          <div className="category-heading">
            <h3>Travaux spécifiques</h3>
            <span>07 — 08</span>
          </div>

          <div className="realisations-grid">
            <article className="realisation-card">
              <div className="realisation-image">
                <img
                  src="/images/realisation-carrelage.jpg"
                  alt="Pose de carrelage"
                />
                <span className="realisation-tag">Carrelage</span>
              </div>

              <div className="realisation-info">
                <div>
                  <h4>Pose de carrelage</h4>
                  <p>Travaux de finition</p>
                </div>
                <span>07</span>
              </div>
            </article>

            <article className="realisation-card">
              <div className="realisation-image">
                <img
                  src="/images/realisation-cloisons.jpg"
                  alt="Installation de cloisons"
                />
                <span className="realisation-tag">Aménagement</span>
              </div>

              <div className="realisation-info">
                <div>
                  <h4>Création de cloisons</h4>
                  <p>Aménagement intérieur</p>
                </div>
                <span>08</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="realisations-cta">
        <span className="services-eyebrow">ET SI C'ÉTAIT VOTRE PROJET ?</span>

        <h2>
          Votre projet mérite
          <span> toute notre attention.</span>
        </h2>

        <p>
          Vous avez une idée, un projet de rénovation ou des travaux à réaliser
          ? Contactez-nous pour en discuter.
        </p>

        <Link to="/devis" className="services-button">
          Demander un devis <span>→</span>
        </Link>
      </section>
    </main>
  );
}
