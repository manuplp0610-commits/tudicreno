import "./serviceCard.css";
import { Link } from "react-router-dom";

export default function ServiceCard({ image, alt, title, link }) {
  return (
    <div className="service-card">
      <div className="service-card-img">
        <img src={image} alt={alt} />
      </div>

      <div className="service-card-content">
        <h3>{title}</h3>

        <Link to={link} className="service-card-btn">
          Découvrir →
        </Link>
      </div>
    </div>
  );
}
