import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
  FaDatabase,
} from "react-icons/fa";
import "../styles/Skills.css";

function Skills() {
  const skills = [
    { name: "HTML5", icon: <FaHtml5 />, level: "90%" },
    { name: "CSS3", icon: <FaCss3Alt />, level: "85%" },
    { name: "JavaScript", icon: <FaJs />, level: "75%" },
    { name: "React.js", icon: <FaReact />, level: "80%" },
    { name: "Bootstrap", icon: <FaBootstrap />, level: "85%" },
    { name: "Git", icon: <FaGitAlt />, level: "70%" },
    { name: "GitHub", icon: <FaGithub />, level: "75%" },
    { name: "MySQL", icon: <FaDatabase />, level: "65%" },
  ];

  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <div className="skills-heading text-center">
          <span>MY EXPERTISE</span>
          <h2>Technical <strong>Skills</strong></h2>
          <p>Technologies and tools I use to build web applications.</p>
        </div>

        <div className="row mt-5">
          {skills.map((skill, index) => (
            <div className="col-md-6 col-lg-3 mb-4" key={index}>
              <div className="skill-card">
                <div className="skill-icon">{skill.icon}</div>
                <h5>{skill.name}</h5>
                <div className="skill-progress">
                  <div
                    className="skill-progress-fill"
                    style={{ width: skill.level }}
                  ></div>
                </div>
                <span className="skill-percentage">{skill.level}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;