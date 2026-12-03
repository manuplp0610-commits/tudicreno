import { Link } from "react-router-dom";
import "./services.css";
import imgRenoInt from "../../assets/bg-section-renov-int.png";

export default function Services() {
  return (
    <main className="services-page">
      <section className="services-hero">
        <div className="services-hero-content">
          <span className="services-eyebrow">NOS SERVICES</span>

          <h1>
            Votre projet,
            <span> notre savoir-faire.</span>
          </h1>

          <p>
            De la rénovation complète aux travaux spécifiques, Tudic Reno vous
            accompagne dans la transformation et l'amélioration de votre
            habitation.
          </p>

          <a href="/devis" className="services-button">
            Demander un devis <span>→</span>
          </a>
        </div>

        <div className="services-hero-image">
          <img src={imgRenoInt} alt="Travaux de rénovation intérieure" />
        </div>
      </section>
      <section className="complete-renovation">
        <div className="section-intro">
          <span className="services-eyebrow">NOTRE SPÉCIALITÉ</span>

          <h2>
            La rénovation complète,
            <span> de A à Z.</span>
          </h2>

          <p>
            Vous souhaitez transformer entièrement votre habitation ? Nous vous
            accompagnons à chaque étape de votre projet, de la préparation aux
            finitions, avec une approche adaptée à vos besoins et à votre
            budget.
          </p>
        </div>

        <div className="renovation-content">
          <div className="renovation-image">
            <img
              src="/images/renovation-complete.jpg"
              alt="Projet de rénovation complète"
            />
          </div>

          <div className="renovation-details">
            <h3>Un seul interlocuteur pour votre projet.</h3>

            <p>
              Que vous souhaitiez moderniser une pièce, repenser vos espaces ou
              entreprendre une rénovation complète, nous mettons notre
              savoir-faire au service de votre projet.
            </p>

            <ul>
              <li>Rénovation de maisons et d'appartements</li>
              <li>Transformation et réaménagement des espaces</li>
              <li>Coordination des différents travaux</li>
              <li>Travaux de finition et mise en valeur</li>
            </ul>

            <Link to="/devis" className="text-link">
              Discutons de votre projet <span>→</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="renovation-types">
        <div className="section-intro">
          <span className="services-eyebrow">NOS DOMAINES D'INTERVENTION</span>

          <h2>
            Des solutions adaptées
            <span> à chaque espace.</span>
          </h2>

          <p>
            Nous intervenons aussi bien à l'intérieur qu'à l'extérieur de votre
            habitation, pour des rénovations complètes ou des travaux ciblés.
          </p>
        </div>

        <div className="renovation-cards">
          <article className="renovation-card">
            <div className="renovation-card-image">
              <img
                src="/images/renovation-interieure.jpg"
                alt="Rénovation intérieure"
              />
            </div>

            <div className="renovation-card-content">
              <span>01 / INTÉRIEUR</span>
              <h3>Rénovation intérieure</h3>

              <p>
                Modernisez vos espaces de vie et donnez une nouvelle dimension à
                votre intérieur grâce à des travaux réalisés selon vos envies.
              </p>

              <Link to="/realisations">Découvrir nos rálisations →</Link>
            </div>
          </article>

          <article className="renovation-card">
            <div className="renovation-card-image">
              <img
                src="/images/renovation-exterieure.jpg"
                alt="Rénovation extérieure"
              />
            </div>

            <div className="renovation-card-content">
              <span>02 / EXTÉRIEUR</span>
              <h3>Rénovation extérieure</h3>

              <p>
                Améliorez l'apparence, le confort et la protection de votre
                habitation grâce à nos travaux de rénovation extérieure.
              </p>

              <Link to="/realisations">Découvrir nos rálisations →</Link>
            </div>
          </article>
        </div>
      </section>
      <section className="expertise-section">
        <div className="section-intro">
          <span className="services-eyebrow">NOS COMPÉTENCES</span>

          <h2>
            Un savoir-faire
            <span> polyvalent.</span>
          </h2>

          <p>
            Des travaux spécifiques aux projets de rénovation plus importants,
            nous proposons différentes prestations pour répondre à vos besoins.
          </p>
        </div>

        <div className="expertise-grid">
          <article className="expertise-item">
            <span>01</span>
            <h3>Maçonnerie</h3>
            <p>Travaux de maçonnerie et transformations.</p>
          </article>

          <article className="expertise-item">
            <span>02</span>
            <h3>Plâtrage</h3>
            <p>Préparation et rénovation des surfaces murales.</p>
          </article>

          <article className="expertise-item">
            <span>03</span>
            <h3>Carrelage</h3>
            <p>Pose de carrelage et revêtements de sol.</p>
          </article>

          <article className="expertise-item">
            <span>04</span>
            <h3>Peinture</h3>
            <p>Travaux de peinture et finitions intérieures.</p>
          </article>

          <article className="expertise-item">
            <span>05</span>
            <h3>Électricité</h3>
            <p>Travaux et installations électriques.</p>
          </article>

          <article className="expertise-item">
            <span>06</span>
            <h3>Plomberie</h3>
            <p>Installations et travaux de plomberie.</p>
          </article>

          <article className="expertise-item">
            <span>07</span>
            <h3>Chauffage</h3>
            <p>Travaux et installations de chauffage.</p>
          </article>

          <article className="expertise-item">
            <span>08</span>
            <h3>Isolation</h3>
            <p>Amélioration de l'isolation de votre habitation.</p>
          </article>

          <article className="expertise-item">
            <span>09</span>
            <h3>Toiture</h3>
            <p>Travaux et rénovation de toiture.</p>
          </article>

          <article className="expertise-item">
            <span>10</span>
            <h3>Cloisons</h3>
            <p>Création et pose de cloisons intérieures.</p>
          </article>

          <article className="expertise-item">
            <span>11</span>
            <h3>Faux plafonds</h3>
            <p>Installation et aménagement de faux plafonds.</p>
          </article>
        </div>
      </section>
      <section className="additional-services">
        <div className="additional-content">
          <span className="services-eyebrow">SERVICES COMPLÉMENTAIRES</span>

          <h2>
            Besoin de matériel
            <span> ou de transport ?</span>
          </h2>

          <p>
            Tudic Reno propose également des solutions pratiques pour faciliter
            vos travaux et vos déplacements de matériel.
          </p>

          <div className="additional-list">
            <div>
              <span>01</span>
              <div>
                <h3>Location de remorque</h3>
                <p>
                  Une solution pratique pour transporter vos matériaux et
                  équipements.
                </p>
              </div>
            </div>

            <div>
              <span>02</span>
              <div>
                <h3>Transport de matériel</h3>
                <p>
                  Un service de transport pour faciliter l'acheminement de votre
                  matériel.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="additional-image">
          <img
            src="/images/transport-remorque.jpg"
            alt="Transport de matériel et remorque"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <span className="services-eyebrow">VOTRE PROJET, NOTRE PRIORITÉ</span>

        <h2>
          Et si nous donnions vie
          <span> à votre projet ?</span>
        </h2>

        <p>
          Une rénovation complète ou un travail spécifique ? Parlons ensemble de
          vos besoins et trouvons la solution adaptée.
        </p>

        <Link to="/devis" className="services-button">
          Demander un devis <span>→</span>
        </Link>
      </section>
    </main>
  );
}
