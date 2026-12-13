import React from "react";
import { FaCode } from "react-icons/fa";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg portfolio-navbar">
      <div className="container">

        <a className="navbar-brand portfolio-logo" href="#home">
          <FaCode /> Shraddha<span>.</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#portfolioNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="portfolioNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">

            {["Home", "About", "Skills", "Projects", "Education", "Contact"].map(item => (
              <li className="nav-item" key={item}>
                <a className="nav-link" href={`#${item.toLowerCase()}`}>
                  {item}
                </a>
              </li>
            ))}

            <li className="nav-item ms-lg-3">
              <a href="#contact" className="nav-hire-btn">
                Hire Me
              </a>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;