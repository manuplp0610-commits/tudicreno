import { NavLink } from "react-router-dom";

import logo1 from "/logo1Small.png";
import logo2 from "/logo2Large.png";
import "./navbar.css";

export default function Navbar() {
  return (
    <div className="navbar">
      <div className="navbar-logo">
        <NavLink to="/">
          <img
            className="navbar-logo-logo1"
            src={logo1}
            alt="logo de la société Tudicreno"
          />
          <img className="navbar-logo-logo2" src={logo2} alt="" />
        </NavLink>
      </div>
      <div className="navbar-list">
        <ul>
          <li>
            <NavLink to="/">Accueil</NavLink>
          </li>
          <li>
            <NavLink to="/services">Services</NavLink>
          </li>
          <li>
            <NavLink to="/realisations">Réalisations</NavLink>
          </li>
          <li>
            <NavLink to="/about">A Propos</NavLink>
          </li>
          <li>
            <a href="#footer">Contact</a>
          </li>
          <li>
            <NavLink to="/devis" className="navbar-devis">
              Demander un devis
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
}
