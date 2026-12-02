import Hero from "../../compenents/hero/Hero";
import { Link } from "react-router-dom";
import "./home.css";

import bgAbout from "../../assets/bg-about.jpg";
import bgHero from "../../assets/bg-hero.webp";

import ServiceCard from "../../compenents/serviceCard/ServiceCard";

import imgRenoInt from "../../assets/bg-section-renov-int.webp";
import imgRenoExt from "../../assets/bg-section-renov-ext.jfif";
import imgRenoOther from "../../assets/bg-section-other.jfif";

export default function Home() {
  return (
    <div className="home">
      <Hero />
      <div className="home-about">
        <div className="home-about-txt">
          <h3>TudicReno</h3>

          <h2>
            Un savoir-faire au <br />
            service de vos projets
          </h2>

          <p>
            De la rénovation intérieure aux travaux extérieurs, TudicReno vous
            accompagne dans vos projets avec sérieux, expérience et attention
            aux détails.
          </p>

          <span>
            <Link to="/about">
              En savoir plus <span>→</span>
            </Link>
          </span>
        </div>

        <div className="home-about-img">
          <img src={bgAbout} alt="Présentation de TudicReno" />
        </div>
      </div>
      <div className="home-services">
        <div className="home-section-divider"></div>

        <h3>Nos Services</h3>

        <div className="home-services-header">
          <div className="home-services-header-txt">
            <p>
              Des solutions complètes pour
              <br /> chaque type de projet.
            </p>
          </div>

          <div className="home-services-header-line"></div>
        </div>

        <div className="home-services-cards">
          <ServiceCard
            link="/services"
            title="Rénovation intérieure"
            image={imgRenoInt}
          />

          <ServiceCard
            link="/services"
            title="Rénovation extérieure"
            image={imgRenoExt}
          />

          <ServiceCard
            link="/services"
            title="Autres services"
            image={imgRenoOther}
          />
        </div>
      </div>
      <div className="home-realisation">
        <div className="home-section-divider"></div>
        <h3>Nos réalisations</h3>
        <div className="home-realisation-header">
          <div className="home-services-header-txt">
            <p>
              Des solutions complètes pour
              <br /> chaque type de projet.
            </p>
          </div>

          <div className="home-services-header-line"></div>

          <Link to="/realisations" className="home-realisation-btn">
            Voir tous nos projets →
          </Link>
        </div>{" "}
        <div className="home-realisation-gallery">
          <div className="realisation-item">
            <img src={imgRenoInt} alt="Projet de rénovation intérieure" />
          </div>

          <div className="realisation-item">
            <img src={imgRenoExt} alt="Travaux de rénovation" />
          </div>

          <div className="realisation-item">
            <img src={bgAbout} alt="Aménagement intérieur" />
          </div>

          <div className="realisation-item">
            <img src={bgHero} alt="Projet de rénovation extérieure" />
          </div>

          <div className="realisation-item">
            <img src={imgRenoInt} alt="Réalisation TudicReno" />
          </div>
        </div>
      </div>
    </div>
  );
}
