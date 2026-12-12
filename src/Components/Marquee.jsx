import "../css/Marquee.css";

const items = [
    "Creative Problem Solving",
    "Frontend Engineering",
    "AI Meets Creativity",
    "Code With Personality",
    "Modern Web Experiences",
    "Always Learning & Building",
];

const Marquee = () => {
    return (
        <div className="marquee position-relative overflow-hidden" aria-label="Skills">
            <div className="marquee-track d-flex">
                {[...items, ...items].map((item, index) => (
                    <div
                        className={`marquee-item d-flex align-items-center text-nowrap ${index % 2 === 1 ? "outline" : ""}`}
                        key={index}
                    >
                        <span className="marquee-text">{item}</span>
                        <i className="marquee-star fa-solid fa-code" aria-hidden="true"></i>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Marquee;