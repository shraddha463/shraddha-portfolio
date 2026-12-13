import React from "react";
import {
  FaBriefcase,
  FaLaptopCode,
  FaUsers,
} from "react-icons/fa";
import "../styles/Experience.css";

function Experience() {
  const experiences = [
    {
      role: "Frontend Developer",
      company: "Academic & Personal Projects",
      duration: "2024 – Present",
      description:
        "Developing responsive web applications using React, JavaScript, HTML, CSS and Bootstrap. Building reusable components and improving user interface experiences.",
      icon: <FaLaptopCode />,
    },
    {
      role: "Web Development Learner",
      company: "Self Learning",
      duration: "2023 – Present",
      description:
        "Learning modern web development technologies, practicing frontend development and building projects to improve programming and problem-solving skills.",
      icon: <FaUsers />,
    },
  ];

  return (
    <section className="experience-section" id="experience">
      <div className="container">
        <div className="experience-heading text-center">
          <span>MY JOURNEY</span>
          <h2>Experience & <strong>Learning</strong></h2>
          <p>My practical development experience and learning journey.</p>
        </div>

        <div className="experience-list">
          {experiences.map((item, index) => (
            <div className="experience-card" key={index}>
              <div className="experience-icon">{item.icon}</div>

              <div className="experience-content">
                <span className="experience-duration">
                  {item.duration}
                </span>

                <h3>{item.role}</h3>
                <h5>{item.company}</h5>
                <p>{item.description}</p>
              </div>

              <FaBriefcase className="experience-watermark" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;