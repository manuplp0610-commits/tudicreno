import "./hero.css";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <div className="hero">
      <p>RÉNOVATION - LIÉGE & PROVINCE</p>
      <h1>
        Vos projets de <br />
        renovation, entre de <br />
        bonnes mais.
      </h1>
      <p>
        Des travaux soignés et un savoir-faire <br />
        polyvalant pour donner vie a vos projets
      </p>
      <div className="hero-button">
        <button>
          <Link to="/services">Découvrir nos services</Link>
        </button>
        <button>Demander un devis</button>
      </div>
    </div>
  );
}
