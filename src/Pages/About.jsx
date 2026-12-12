import "../css/About.css";
import Technical from "../Components/Technical";


const stats = [
  { number: "1+", label: "Years of Experience" },
  { number: "8+", label: "Projects Completed" },
];

const About = () => (
 <>
  <section id="about" className="about">
    <div className="container">
      <div className="about-container mx-auto p-4 p-md-5">
        <div className="text-center mb-5">
          <span className="about-badge d-inline-block position-relative rounded-pill px-4 py-2 fw-semibold">
            HELLO
          </span>
          <h2 className="about-title fw-bold mt-3 mb-0">Introduction About Me</h2>
        </div>

        <p className="about-text ps-3 mb-4">
          I'm Muhammed, a passionate Frontend Developer with a keen eye for
          detail and a love for creating beautiful, functional web experiences.
          With expertise in modern JavaScript frameworks and a strong foundation
          in UI/UX principles, I transform ideas into responsive, user-friendly
          applications.
        </p>
        <p className="about-text ps-3 mb-4">
          My journey in web development has equipped me with the skills to tackle
          complex challenges and deliver high-quality solutions. I believe in
          writing clean, maintainable code and constantly learning new
          technologies to stay ahead in this ever-evolving field.
        </p>

        <div className="row justify-content-center g-3 g-md-5 my-2">
          {stats.map((stat) => (
            <div className="col-6 col-md-3" key={stat.label}>
              <div className="stat-card h-100 text-center p-3">
                <span className="stat-number d-block fw-bolder fs-2">{stat.number}</span>
                <span className="stat-label small text-uppercase">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="d-grid d-md-flex justify-content-md-center mt-4">
          <a href="/skill" className="btn about-btn rounded-pill px-5 py-3 fw-semibold">
            View My Skills →
          </a>
        </div>
      </div>
    </div>
  </section>
      <Technical />
  </>
);

export default About;