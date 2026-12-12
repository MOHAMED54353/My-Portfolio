import React, { useEffect } from "react";
import Hero from "../Components/Hero";
import Contact from "../Components/Contact";
import About from "../Components/About";
import Projects from "../Components/Projects";
import Scroll from "../Components/Scroll";
import Technical from "../Components/Technical";
import Marquee from "../Components/Marquee";
import "../css/Home.css";

const Home = () => {
  useEffect(() => {
    const words = ["Front-End Engineer", "React.js Developer"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timer;

    const type = () => {
      const current = words[wordIndex];
      const el = document.getElementById("typed");
      if (!el) return;
      if (!isDeleting) {
        el.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          isDeleting = true;
          timer = setTimeout(type, 1800);
          return;
        }
      } else {
        el.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          timer = setTimeout(type, 400);
          return;
        }
      }
      timer = setTimeout(type, isDeleting ? 55 : 90);
    };
    timer = setTimeout(type, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document
      .querySelectorAll(".animate-on-scroll")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Hero />
      <section className="hero">
        <div className="hero-content hero-animate">
          <h1 className="h1">
            Hi <span className="wave">👋</span> I'm Muhamed Elsayed
          </h1>
          <p className="hero-title">
            <span className="typed-text" id="typed"></span>
            <span className="typed-cursor">|</span>
          </p>
          <p className="hero-description ">
          I'm a Software Engineer focused on building
          modern, responsive web applications with React and JavaScript. I enjoy
          creating intuitive user experiences, solving problems, and turning
          ideas into functional digital solutions while continuously exploring
          new technologies.
          </p>
          <div className="hero-buttons">
            <button
              className="btn btn-primary"
              onClick={() => window.open("https://github.com/MOHAMED54353", "_blank")}
            >
              Github
              <i className="fas fa-arrow-right"></i>
            </button>
            <a href="/Cv-Muhammed.pdf" className="btn btn-secondary" target="_blank" >
              Download CV <i className="fas fa-download"></i>
            </a>
          </div>
        </div>

        <div className="hero-image hero-animate">
          <div className="image-container">
            <div className="gradient-ring"></div>
            <img
              src="/صورة واتساب بتاريخ 1447-01-04 في 06.50.19_76423597.jpg"
              alt="profile photo"
            />
            <div className="decoration"></div>
            <div className="decoration"></div>
            <div className="decoration"></div>
          </div>
        </div>
      </section>
      <About />
      <Technical />
      <Projects />
      <Marquee />
      <Contact />
      <Scroll />
    </>
  );
};

export default Home;