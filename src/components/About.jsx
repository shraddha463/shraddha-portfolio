import React from "react";
import {
  FaUserGraduate,
  FaCode,
  FaLaptopCode,
  FaLightbulb,
} from "react-icons/fa";

import "../styles/About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">

        <div className="about-heading text-center">
          <span>GET TO KNOW ME</span>
          <h2>
            About <strong>Me</strong>
          </h2>
          <p>
            A little introduction about my journey and passion.
          </p>
        </div>

        <div className="row align-items-center mt-5">

          <div className="col-lg-5 mb-4">
            <div className="about-image-box">
              <div className="about-image-placeholder">
                <FaCode />
                <h3>Frontend Developer</h3>
                <p>
                  Turning ideas into digital experiences.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <h3 className="about-title">
              I'm Shraddha Jadhav, a passionate
              <span> Frontend Developer.</span>
            </h3>

            <p className="about-description">
              I am a BCA student passionate about web development and
              creating modern, responsive and user-friendly websites.
              I enjoy learning new technologies and building practical
              projects using React, JavaScript, HTML and CSS.
            </p>

            <div className="about-info-grid">

              <div>
                <FaUserGraduate />
                <span>BCA Student</span>
              </div>

              <div>
                <FaCode />
                <span>React Developer</span>
              </div>

              <div>
                <FaLaptopCode />
                <span>Web Development</span>
              </div>

              <div>
                <FaLightbulb />
                <span>Creative Thinker</span>
              </div>

            </div>

            <a href="#contact" className="about-contact-btn">
              Let's Connect →
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;