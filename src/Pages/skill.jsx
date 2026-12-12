import React, { useEffect, useState } from "react";
import "../css/Skill.css";

const skills = [
    { name: "HTML", category: "Frontend", level: 90, icon: "fab fa-html5", color: "#E34F26" },
    { name: "CSS", category: "Frontend", level: 90, icon: "fab fa-css3-alt", color: "#1572B6" },
    { name: "JavaScript", category: "Frontend", level: 80, icon: "fab fa-js", color: "#F7DF1E" },
    { name: "C++", category: "Languages", level: 70, icon: "fas fa-code", color: "#0a8aed" },
    { name: "React.JS", category: "Frontend", level: 80, icon: "fab fa-react", color: "#61DAFB" },
    { name: "Tailwind CSS", category: "Frontend", level: 80, icon: "fas fa-wind", color: "#06B6D4" },
    { name: "Bootstrap", category: "Frontend", level: 90, icon: "fab fa-bootstrap", color: "#7952B3" },
    { name: "Responsive Design", category: "Frontend", level: 90, icon: "fas fa-mobile-alt", color: "#8b949e" },
    { name: "Axios", category: "Libraries", level: 80, icon: "fa-solid fa-arrow-up-short-wide", color: "#11c4f5" },
    { name: "Zod", category: "Libraries", level: 70, icon: "fa-solid fa-database", color: "#f43f5e" },
    { name: "Redux", category: "Libraries", level: 70, icon: "fa-solid fa-cubes", color: "#764ABC" },
    { name: "Zustand", category: "Libraries", level: 70, icon: "fas fa-cog", color: "#8b949e" },
    { name: "Figma", category: "Tools", level: 70, icon: "fab fa-figma", color: "#F24E1E" },
    { name: "GitHub", category: "Tools", level: 80, icon: "fab fa-github", color: "#8b949e" },
    { name: "Git", category: "Tools", level: 80, icon: "fab fa-git-alt", color: "#F05032" },
    { name: "Vite", category: "Tools", level: 80, icon: "fas fa-bolt", color: "#646cff" },
    { name: "Netlify", category: "Tools", level: 80, icon: "fa-solid fa-cloud-arrow-up", color: "#00C7B7" },
    { name: "NPM", category: "Tools", level: 80, icon: "fa-brands fa-npm", color: "#CB3837" },
];

const categories = ["All", "Frontend", "Libraries", "Tools"];

const getLabel = (level) =>
    level >= 90 ? "Expert" : level >= 75 ? "Advanced" : "Intermediate";

const Skills = () => {
    const [active, setActive] = useState("All");

    const filtered =
        active === "All" ? skills : skills.filter((s) => s.category === active);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    entry.target.classList.toggle("in-view", entry.isIntersecting);
                });
            },
            { threshold: 0.1 }
        );

        document
            .querySelectorAll(".skill-wrapper")
            .forEach((card) => observer.observe(card));

        return () => observer.disconnect();
    }, [active]);

    return (
        <section className="skills-section py-5" id="Skill">
            <div className="container my-4 pt-4">
                <div className="text-center my-4">
                    <p className="skills-label fw-bold fs-5 mt-4">Skills</p>
                    <h2 className="fw-semibold">My Technical Proficiency</h2>
                </div>

                <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            className={`btn skill-tab px-4 py-2 ${active === cat ? "active" : ""}`}
                            onClick={() => setActive(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                    {filtered.map((skill) => (
                        <div className="col" key={skill.name}>
                            <div className="skill-wrapper h-100" style={{ "--c": skill.color }}>
                                <div className="card skill-card h-100">
                                    <div className="card-body p-4">
                                        <div className="d-flex align-items-center gap-3 mb-4">
                                            <div className="skill-icon rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 fs-4">
                                                <i className={skill.icon} style={{ color: skill.color }}></i>
                                            </div>
                                            <h3 className="h5 fw-semibold mb-0 me-auto">{skill.name}</h3>
                                            <span className="badge skill-badge rounded-pill fw-medium">
                                                {getLabel(skill.level)}
                                            </span>
                                        </div>

                                        <div className="d-flex justify-content-between skill-muted mb-2">
                                            <span>Proficiency</span>
                                            <span>{skill.level}%</span>
                                        </div>

                                        <div
                                            className="progress skill-progress"
                                            role="progressbar"
                                            aria-label={skill.name}
                                            aria-valuenow={skill.level}
                                            aria-valuemin="0"
                                            aria-valuemax="100"
                                        >
                                            <div className="progress-bar" style={{ width: `${skill.level}%` }}></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;