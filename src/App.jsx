import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  useEffect(() => {
    const animatedElements = [
      ".about-image-box",
      ".about-title",
      ".about-description",
      ".about-info-grid",
      ".skill-card",
      ".project-card",
      ".education-card",
      ".experience-card",
      ".resume-card",
      ".contact-info",
      ".contact-form",
    ];

    animatedElements.forEach((selector) => {
      document.querySelectorAll(selector).forEach((element, index) => {
        element.setAttribute("data-aos", "fade-up");
        element.setAttribute("data-aos-delay", (index % 4) * 100);
      });
    });

    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
      mirror: false,
    });

    return () => {
      AOS.refreshHard();
    };
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Experience />
      <Resume />
      <Contact />
      <Footer />
    </>
  );
}

export default App;