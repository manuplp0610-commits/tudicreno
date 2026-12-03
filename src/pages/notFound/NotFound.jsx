import { Link } from "react-router-dom";
import "./notFound.css";

function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found-content">
        <span className="not-found-code">404</span>

        <p className="not-found-eyebrow">Page introuvable</p>

        <h1>Oups ! Cette page n'existe pas.</h1>

        <p className="not-found-description">
          La page que vous recherchez a peut-être été déplacée, supprimée ou
          n'existe tout simplement pas.
        </p>

        <Link to="/" className="not-found-button">
          Retour à l'accueil
          <span>→</span>
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
