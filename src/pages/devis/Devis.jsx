import "./devis.css";

export default function Devis() {
  return (
    <main className="quote-page">
      <section className="quote-header">
        <span className="quote-eyebrow">VOTRE PROJET COMMENCE ICI</span>
        <h1>Parlons de votre projet.</h1>
        <p>
          Vous avez un projet de rénovation ? Décrivez-nous vos envies, vos
          besoins et vos attentes. Nous reviendrons vers vous pour discuter
          ensemble de sa réalisation.
        </p>
      </section>

      <section className="quote-container">
        <form className="quote-form">
          <div className="form-section">
            <div className="form-section-title">
              <span className="section-number">01</span>
              <div>
                <h2>Vos coordonnées</h2>
                <p>Comment pouvons-nous vous contacter ?</p>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="firstname">Prénom *</label>
                <input type="text" id="firstname" placeholder="Votre prénom" />
              </div>

              <div className="form-group">
                <label htmlFor="lastname">Nom *</label>
                <input type="text" id="lastname" placeholder="Votre nom" />
              </div>

              <div className="form-group">
                <label htmlFor="email">Adresse e-mail *</label>
                <input
                  type="email"
                  id="email"
                  placeholder="exemple@email.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Téléphone *</label>
                <input
                  type="tel"
                  id="phone"
                  placeholder="Votre numéro de téléphone"
                />
              </div>
            </div>
          </div>
          <div className="form-section">
            <div className="form-section-title">
              <span className="section-number">02</span>
              <div>
                <h2>Votre projet</h2>
                <p>Parlez-nous des travaux que vous envisagez.</p>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="project-type">Type de travaux *</label>
              <select id="project-type" defaultValue="">
                <option value="" disabled>
                  Sélectionnez un type de travaux
                </option>
                <option>Rénovation complète</option>
                <option>Rénovation intérieure</option>
                <option>Rénovation extérieure</option>
                <option>Aménagement intérieur</option>
                <option>Peinture et finitions</option>
                <option>Autres travaux</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="project-description">
                Description de votre projet *
              </label>
              <textarea
                id="project-description"
                rows="6"
                placeholder="Décrivez-nous votre projet, vos envies et les travaux à réaliser..."
              ></textarea>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="location">Localité du chantier *</label>
                <input type="text" id="location" placeholder="Ex. : Liège" />
              </div>

              <div className="form-group">
                <label htmlFor="surface">Surface approximative (m²)</label>
                <input type="number" id="surface" placeholder="Ex. : 80" />
              </div>
            </div>
          </div>
          <div className="form-section">
            <div className="form-section-title">
              <span className="section-number">03</span>
              <div>
                <h2>Budget et délais</h2>
                <p>Quelques précisions pour mieux cibler vos attentes.</p>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="budget">Budget estimé</label>
                <select id="budget" defaultValue="">
                  <option value="" disabled>
                    Sélectionnez votre budget
                  </option>
                  <option>Moins de 5 000 €</option>
                  <option>5 000 € à 10 000 €</option>
                  <option>10 000 € à 20 000 €</option>
                  <option>20 000 € à 50 000 €</option>
                  <option>Plus de 50 000 €</option>
                  <option>À définir ensemble</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="deadline">Début souhaité des travaux</label>
                <select id="deadline" defaultValue="">
                  <option value="" disabled>
                    Sélectionnez une période
                  </option>
                  <option>Dès que possible</option>
                  <option>Dans les 1 à 3 mois</option>
                  <option>Dans les 3 à 6 mois</option>
                  <option>Dans plus de 6 mois</option>
                  <option>Pas encore défini</option>
                </select>
              </div>
            </div>
          </div>
          <div className="form-section">
            <div className="form-section-title">
              <span className="section-number">04</span>
              <div>
                <h2>Informations complémentaires</h2>
                <p>Un dernier détail à nous communiquer ?</p>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Votre message (facultatif)</label>
              <textarea
                id="message"
                rows="4"
                placeholder="Une précision, une question ou une information supplémentaire..."
              ></textarea>
            </div>
          </div>
          <div className="quote-submit">
            <p>* Les champs marqués d'un astérisque sont obligatoires.</p>

            <button type="submit">
              Envoyer ma demande
              <span>→</span>
            </button>
            <div className="valid-form">
              <input id="valid-form-input" type="checkbox" />
              <label htmlFor="valid-form-input">
                J’accepte que mes données soient utilisées afin de répondre à ma
                demande.
              </label>
            </div>

            <small>
              Votre demande sera transmise directement à notre équipe.
            </small>
          </div>
        </form>
      </section>
    </main>
  );
}
