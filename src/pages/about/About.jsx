import "./about.css";

export default function About() {
  return (
    <main className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="services-eyebrow">À PROPOS DE TUDIC RENO</span>

          <h1>
            Construire,
            <span> transformer, valoriser.</span>
          </h1>

          <p>
            Chaque projet mérite une attention particulière. Chez Tudic Reno,
            nous mettons notre savoir-faire au service de vos envies pour donner
            vie à des espaces qui vous ressemblent.
          </p>

          <a href="/devis" className="services-button">
            Parlons de votre projet <span>→</span>
          </a>
        </div>

        <div className="about-hero-image">
          <img
            src="/images/about-hero.jpg"
            alt="Projet de rénovation réalisé par Tudic Reno"
          />
        </div>
      </section>

      {/* PRESENTATION */}
      <section className="about-introduction">
        <div className="about-intro-image">
          <img
            src="/images/about-team.jpg"
            alt="Travaux de rénovation et savoir-faire"
          />
        </div>

        <div className="about-intro-content">
          <span className="services-eyebrow">QUI SOMMES-NOUS ?</span>

          <h2>
            Une approche centrée sur
            <span> vos projets.</span>
          </h2>

          <p>
            Tudic Reno accompagne les particuliers dans leurs projets de
            rénovation intérieure et extérieure.
          </p>

          <p>
            De la transformation complète d'une habitation aux travaux plus
            spécifiques, nous proposons des solutions adaptées aux besoins de
            chaque client.
          </p>

          <p>
            Notre objectif : vous accompagner avec sérieux, professionnalisme et
            une attention particulière portée à la qualité du travail réalisé.
          </p>
        </div>
      </section>

      {/* PHILOSOPHIE */}
      <section className="about-philosophy">
        <div className="about-philosophy-header">
          <span className="services-eyebrow">NOTRE PHILOSOPHIE</span>

          <h2>
            Bien plus que des travaux,
            <span> un projet à concrétiser.</span>
          </h2>

          <p>
            Parce que chaque habitation est différente, chaque projet mérite une
            approche personnalisée.
          </p>
        </div>

        <div className="about-values">
          <article className="about-value">
            <span>01</span>
            <h3>Le savoir-faire</h3>
            <p>
              Mettre nos compétences et notre expérience au service de travaux
              réalisés avec attention.
            </p>
          </article>

          <article className="about-value">
            <span>02</span>
            <h3>La qualité</h3>
            <p>
              Accorder une importance particulière aux détails, aux finitions et
              au résultat final.
            </p>
          </article>

          <article className="about-value">
            <span>03</span>
            <h3>L'écoute</h3>
            <p>
              Comprendre vos attentes pour proposer des solutions adaptées à
              votre projet et à votre budget.
            </p>
          </article>

          <article className="about-value">
            <span>04</span>
            <h3>La confiance</h3>
            <p>
              Construire une relation transparente et professionnelle tout au
              long de votre projet.
            </p>
          </article>
        </div>
      </section>

      {/* SAVOIR-FAIRE */}
      <section className="about-expertise">
        <div className="about-expertise-content">
          <span className="services-eyebrow">NOTRE EXPERTISE</span>

          <h2>
            Un accompagnement
            <span> de A à Z.</span>
          </h2>

          <p>
            Rénovation complète, transformation intérieure, travaux extérieurs
            ou interventions spécifiques : Tudic Reno vous accompagne dans les
            différentes étapes de vos travaux.
          </p>

          <p>
            Grâce à une approche polyvalente, nous pouvons répondre à différents
            besoins et vous proposer une solution adaptée à votre habitation.
          </p>

          <a href="/services" className="text-link">
            Découvrir nos services <span>→</span>
          </a>
        </div>

        <div className="about-expertise-image">
          <img src="/images/about-expertise.jpg" alt="Travaux de rénovation" />
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <span className="services-eyebrow">VOTRE PROJET COMMENCE ICI</span>

        <h2>
          Vous avez un projet
          <span> de rénovation ?</span>
        </h2>

        <p>
          Faites-nous part de vos envies et de vos besoins. Nous serons ravis
          d'échanger avec vous autour de votre projet.
        </p>

        <a href="/devis" className="services-button">
          Demander un devis <span>→</span>
        </a>
      </section>
    </main>
  );
}
