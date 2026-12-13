import React from "react";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaLaptopCode,
} from "react-icons/fa";
import "../styles/Projects.css";

function Projects() {
  const projects = [
    {
      title: "LearnHub ERP",
      category: "Full Stack Web Application",
      description:
        "An ERP platform designed to manage students, admissions, academics, staff and educational resources.",
      technologies: ["React", "CSS", "JavaScript", "Node.js", "MySQL"],
      github: "https://github.com/shraddha463/LearnHub",
      live: "https://learnhub-frontend-sooty.vercel.app/",
    },

    {
      title: "ExamPortal",
      category: "Web Application",
      description:
        "An examination management platform with payment management, coupon management and administrative features.",
      technologies: ["React", "JavaScript", "CSS", "Expo"],
      github: "https://github.com/Adesh-intellisys/Examportal",
      live: "",
    },

    {
      title: "Fashion Store",
      category: "E-commerce Web Application",
      description:
        "A fashion e-commerce project with a Node.js backend deployed on Vercel, designed to support online shopping functionality.",
      technologies: ["React", "JavaScript", "Node.js", "API", "Vercel"],
      github: "",
      live: "",
      backend:
        "https://fashionstore-backend-qji8vrzjy-shraddha-10d5.vercel.app/",
    },

    {
      title: "Personal Portfolio",
      category: "Frontend Development",
      description:
        "A professional and responsive portfolio website showcasing my skills, projects and educational background.",
      technologies: ["React", "Vite", "Bootstrap", "CSS"],
      github: "https://github.com/shraddha463/shraddha-portfolio",
      live: "https://shraddha-portfolio-nine-theta.vercel.app/",
    },
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="container">

        <div className="projects-heading text-center">
          <span>MY RECENT WORK</span>
          <h2>
            Featured <strong>Projects</strong>
          </h2>
          <p>
            Some projects I have worked on during my development journey.
          </p>
        </div>

        <div className="row mt-5">
          {projects.map((project, index) => (
            <div
              className="col-lg-4 col-md-6 mb-4"
              key={index}
            >
              <div className="project-card">

                <div className="project-preview">
                  <FaLaptopCode />
                  <span>PROJECT 0{index + 1}</span>
                </div>

                <div className="project-content">

                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-tech">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="project-links">

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaGithub /> GitHub
                      </a>
                    )}

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo <FaExternalLinkAlt />
                      </a>
                    )}

                    {project.backend && (
                      <a
                        href={project.backend}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Backend API <FaExternalLinkAlt />
                      </a>
                    )}

                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;