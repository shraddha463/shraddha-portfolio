import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowUp,
  FaCode,
} from "react-icons/fa";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <h2><FaCode /> Shraddha<span>.</span></h2>
            <p>
              Frontend Developer passionate about creating
              modern, responsive and user-friendly web experiences.
            </p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-social">
            <h4>Connect With Me</h4>

            <div className="footer-social-icons">
              <a href="https://github.com/shraddha463"
                target="_blank" rel="noreferrer">
                <FaGithub />
              </a>

              <a href="https://www.linkedin.com/"
                target="_blank" rel="noreferrer">
                <FaLinkedin />
              </a>

              <a href="https://www.instagram.com/"
                target="_blank" rel="noreferrer">
                <FaInstagram />
              </a>
            </div>

            <p>Let's build something amazing together!</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Shraddha Jadhav.
            All Rights Reserved.
          </p>

          <a href="#home" className="back-to-top">
            Back to Top <FaArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;