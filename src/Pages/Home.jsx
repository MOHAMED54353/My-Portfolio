import React, { useEffect } from "react";
import Hero from "../Components/Hero";
import Contact from "../Components/Contact";
import About from "../Components/About";
import Projects from "../Components/Projects";
import Scroll from "../Components/Scroll";
import Technical from "../Components/Technical";
import Marquee from "../Components/Marquee";
import "../css/Home.css";

const techIcons = [
  { name: "Node.js", src: "/Node.js_logo.svg.webp" },
  { name: "JavaScript", src: "/javascript.webp" },
  { name: "React", src: "/React-icon.svg.webp" },
  { name: "Code", src: "/code2.png" },
];

const Home = () => {
  useEffect(() => {
    const words = ["Front-End Engineer", "React.js Developer"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timer;

    const type = () => {
      const el = document.getElementById("typed");
      if (!el) return;

      const current = words[wordIndex];
      charIndex += isDeleting ? -1 : 1;
      el.textContent = current.slice(0, charIndex);

      let delay = isDeleting ? 55 : 90;
      if (!isDeleting && charIndex === current.length) {
        isDeleting = true;
        delay = 1800;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 400;
      }
      timer = setTimeout(type, delay);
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

      <section className="hero d-flex align-items-center">
        <div className="container">
          <div className="row align-items-center justify-content-between g-5">
            <div className="col-lg-7 order-2 order-lg-1 text-center text-lg-start hero-content">
              <h1 className="hero-name fw-bold mb-3">
                Hi <span className="wave">👋</span> I'm Muhamed Elsayed
              </h1>

              <p className="hero-title mb-3">
                <span className="typed-text" id="typed"></span>
                <span className="typed-cursor">|</span>
              </p>

              <p className="hero-description mb-4 mx-auto text-start mx-lg-0">
                I'm a Software Engineer focused on building modern, responsive
                web applications with React and JavaScript. I enjoy creating
                intuitive user experiences, solving problems, and turning ideas
                into functional digital solutions while continuously exploring
                new technologies.
              </p>

              <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
                <a
                  href="https://github.com/MOHAMED54353"
                  className="btn btn-hero btn-hero-primary flex-fill flex-sm-grow-0"
                  target="_blank"
                  rel="noreferrer"
                >
                  Github <i className="fas fa-arrow-right ms-2"></i>
                </a>
                <a
                  href="/Cv-Muhammed.pdf"
                  className="btn btn-hero btn-hero-outline flex-fill flex-sm-grow-0"
                  target="_blank"
                  rel="noreferrer"
                >
                  Download CV <i className="fas fa-download ms-2"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-5 order-1 order-lg-2 d-flex justify-content-center hero-image">
              <div className="image-container">
                <div className="gradient-ring"></div>
                <img
                  className="profile-img rounded-circle w-100 h-100"
                  src="my1.jpg"
                  alt="Muhamed Elsayed"
                />
                {techIcons.map((icon, i) => (
                  <div key={icon.name} className={`tech-icon tech-${i + 1}`}>
                    <img src={icon.src} alt={icon.name} />
                  </div>
                ))}
              </div>
            </div>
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