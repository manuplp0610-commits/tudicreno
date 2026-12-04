import "./footer.css";
import { Link } from "react-router-dom";
import logo1 from "/logo1Small.png";
import logo2 from "/logo2Large.png";
import { useState } from "react";

export default function Footer() {
  const [toggleRecommandation, setToggleRecommandation] = useState(false);
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <div className="footer-about-logo">
            <img className="footer-about-logo1" src={logo1} alt="" />
            <img className="footer-about-logo2" src={logo2} alt="" />
          </div>

          <p>
            Votre partenaire pour tous vos travaux de rénovation. Nous vous
            accompagnons dans vos projets avec sérieux, expérience et attention
            aux détails.
          </p>
          <div className="footer-partners">
            <h3
              className="footer-partners-title"
              onClick={() => setToggleRecommandation(!toggleRecommandation)}
            >
              Nos recommandations{" "}
              <span>{toggleRecommandation ? "↑" : "↓"}</span>
            </h3>
            {toggleRecommandation && (
              <ul>
                <li>
                  <a target="blank" href="https://www.motcha-barista.be/">
                    - Motcha-Barista
                  </a>
                </li>
              </ul>
            )}
          </div>
        </div>

        <div className="footer-links">
          <h3>Navigation</h3>

          <ul>
            <li>
              <Link to="/">Accueil</Link>
            </li>
            <li>
              <Link to="/services">Services</Link>
            </li>
            <li>
              <Link to="/realisations">Ralissations</Link>
            </li>
            <li>
              <Link to="/about">À propos</Link>
            </li>

            <li>
              <Link to="/devis">Devis</Link>
            </li>
          </ul>
        </div>

        <div className="footer-services">
          <h3>Nos services</h3>

          <ul>
            <li>
              <Link to="/services">Rénovation intérieure</Link>
            </li>
            <li>
              <Link to="/services">Rénovation extérieure</Link>
            </li>
            <li>
              <Link to="/services">Travaux de peinture</Link>
            </li>
            <li>
              <Link to="/services">Aménagement</Link>
            </li>
            <li>
              <Link to="/services">Autres travaux</Link>
            </li>
          </ul>
        </div>

        <div id="contact" className="footer-contact">
          <h3>Nous contacter</h3>

          <ul>
            <li>
              <span>Téléphone :</span>
              <a href="tel:+324XXXXXXXX">+32 477 93 74 09</a>
            </li>

            <li>
              <span>Email :</span>
              <a href="mailto:contact@tudicreno.be">stefanotudico@gmail.com</a>
            </li>

            <li>
              <span>Horaires :</span>
              <p>Lundi - Vendredi : 8h - 18h</p>
            </li>
            <li>
              <span>Localisation :</span>
              <p>Liège et province de Liège</p>
            </li>
          </ul>
          <Link to="/devis" className="footer-quote">
            Demander un devis →
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Tudicreno. Tous droits réservés. Site web créé par{" "}
          <a href="#">Neboria Development</a>
        </p>

        <div className="footer-legal">
          <Link to="/mentions-legales">Mentions légales</Link>
          <Link to="/politique-confidentialite">
            Politique de confidentialité
          </Link>
        </div>
      </div>
    </footer>
  );
}
