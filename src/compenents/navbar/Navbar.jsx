import { NavLink, Link } from "react-router-dom";

import logo1 from "/logo1Small.png";
import logo2 from "/logo2Large.png";
import "./navbar.css";

export default function Navbar() {
  return (
    <div className="navbar">
      <div className="navbar-logo">
        <Link
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          to="/"
        >
          <img
            className="navbar-logo-logo1"
            src={logo1}
            alt="logo de la société Tudicreno"
          />
          <img className="navbar-logo-logo2" src={logo2} alt="" />
        </Link>
      </div>
      <div className="navbar-list">
        <ul>
          <li>
            <NavLink
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              to="/"
            >
              Accueil
            </NavLink>
          </li>
          <li>
            <NavLink
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              to="/services"
            >
              Services
            </NavLink>
          </li>
          <li>
            <NavLink
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              to="/realisations"
            >
              Réalisations
            </NavLink>
          </li>
          <li>
            <NavLink
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              to="/about"
            >
              A Propos
            </NavLink>
          </li>
          <li className="navbar-list-btn-contact">
            <a href="#contact">Contact</a>
          </li>
          <li>
            <Link
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              to="/devis"
              className="navbar-devis"
            >
              Demander un devis
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
