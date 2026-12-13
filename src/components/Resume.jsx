import React from "react";
import {
  FaFilePdf,
  FaDownload,
  FaEye,
  FaCheckCircle,
} from "react-icons/fa";
import "../styles/Resume.css";

function Resume() {
  return (
    <section className="resume-section" id="resume">
      <div className="container">
        <div className="resume-heading text-center">
          <span>MY RESUME</span>
          <h2>Professional <strong>Resume</strong></h2>
          <p>Learn more about my education, skills and projects.</p>
        </div>

        <div className="resume-card">
          <div className="resume-icon">
            <FaFilePdf />
          </div>

          <div className="resume-content">
            <h3>Shraddha Jadhav</h3>
            <h5>Frontend Developer</h5>

            <p>
              BCA student passionate about React.js, JavaScript and
              modern web development.
            </p>

            <div className="resume-features">
              <span><FaCheckCircle /> Education</span>
              <span><FaCheckCircle /> Technical Skills</span>
              <span><FaCheckCircle /> Projects</span>
            </div>

            <div className="resume-buttons">
              <a href="/resume.pdf" download className="resume-download">
                <FaDownload /> Download CV
              </a>

              <a href="/resume.pdf" target="_blank" rel="noreferrer"
                className="resume-view">
                <FaEye /> View Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Resume;