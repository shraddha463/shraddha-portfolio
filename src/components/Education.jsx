import React from "react";
import { FaGraduationCap, FaSchool } from "react-icons/fa";
import "../styles/Education.css";

function Education() {
  const education = [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institute: "Vivekanand Institute of Management",
      university: "Gulbarga University",
      year: "2023 – 2026",
      result: "7.7 CGPA",
      icon: <FaGraduationCap />,
    },
    {
      degree: "12th Standard",
      institute: "Higher Secondary Education",
      university: "Karnataka Board",
      year: "2023",
      result: "74%",
      icon: <FaSchool />,
    },
    {
      degree: "10th Standard",
      institute: "Secondary School Education",
      university: "Karnataka Board",
      year: "2021",
      result: "77%",
      icon: <FaSchool />,
    },
  ];

  return (
    <section className="education-section" id="education">
      <div className="container">
        <div className="education-heading text-center">
          <span>MY ACADEMIC JOURNEY</span>
          <h2>My <strong>Education</strong></h2>
          <p>My educational background and academic achievements.</p>
        </div>

        <div className="education-timeline">
          {education.map((item, index) => (
            <div className="education-card" key={index}>
              <div className="education-icon">{item.icon}</div>

              <div className="education-content">
                <span className="education-year">{item.year}</span>
                <h3>{item.degree}</h3>
                <h5>{item.institute}</h5>
                <p>{item.university}</p>
                <span className="education-result">{item.result}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;