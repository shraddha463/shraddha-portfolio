import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowRight,
  FaDownload,
  FaMapMarkerAlt,
  FaCode,
} from "react-icons/fa";

import "../styles/Hero.css";
import heroImage from "../assets/profile.jpeg";

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-background-glow"></div>
      <div className="hero-grid-pattern"></div>

      <div className="container hero-container">
        <div className="row align-items-center">

          {/* LEFT CONTENT */}
          <div className="col-lg-7 hero-content">

            <div className="hero-availability">
              <span className="hero-status-dot"></span>
              Available for Opportunities
            </div>

            <p className="hero-greeting">HELLO, I'M</p>

            <h1>
              Shraddha
              <span> Jadhav.</span>
            </h1>

            <h2>
              Frontend Developer
              <span className="hero-cursor">|</span>
            </h2>

            <p className="hero-description">
              I create modern, responsive and user-friendly web
              applications. Passionate about transforming ideas
              into beautiful digital experiences using React,
              JavaScript and modern web technologies.
            </p>

            <div className="hero-location">
              <FaMapMarkerAlt />
              Basavakalyan, Karnataka, India
            </div>

            <div className="hero-buttons">
              <a href="#projects" className="hero-primary-btn">
                Explore My Work <FaArrowRight />
              </a>

              <a href="/resume.pdf" download className="hero-secondary-btn">
                Download CV <FaDownload />
              </a>
            </div>

            <div className="hero-social-area">
              <span>CONNECT WITH ME</span>

              <div className="hero-social-links">
                <a
                  href="https://github.com/shraddha463"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>

                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>
              </div>
            </div>

          </div>

          {/* RIGHT PROFILE IMAGE */}
          <div className="col-lg-5 hero-image-column">

            <div className="hero-profile-wrapper">

              <div className="hero-profile-decoration"></div>

              <div className="hero-profile-card">
                <div className="hero-image-border">
                  <img
                    src={heroImage}
                    alt="Shraddha Jadhav - Frontend Developer"
                    className="hero-profile-image"
                  />
                </div>
              </div>

              <div className="hero-floating-card">
                <div className="hero-floating-icon">
                  <FaCode />
                </div>

                <div>
                  <strong>Frontend Developer</strong>
                  <span>React.js | JavaScript</span>
                </div>
              </div>

              <div className="hero-small-badge">
                <span>✦</span> Creative Developer
              </div>

            </div>

          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <span></span>
        Scroll to explore
      </div>

    </section>
  );
}

export default Hero;