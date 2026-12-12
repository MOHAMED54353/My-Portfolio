import React from "react";
import "../css/Hero.css";

const Hero = () => {
    return (
        <section
            className="hd-wrap d-flex flex-column align-items-center justify-content-center text-center position-relative overflow-hidden min-vh-100"
            id="home"
        >
            <p className="hd-sub position-relative z-2">
                Welcome to My Website
            </p>

            <p className="hd-eyebrow text-uppercase position-relative z-2">
                CRAFTING DIGITAL EXPERIENCES WITH MODERN WEB TECH
            </p>

            <h1 className="hd-heading position-relative z-2">
                First impressions last<br />
                so <span className="hd-accent">make it count</span>
            </h1>

            <div className="hd-btns d-flex flex-wrap justify-content-center gap-3 position-relative z-2">
                <a
                    href="https://www.linkedin.com/in/muhammed-el-sayed-416739282"
                    target="_blank"
                    rel="noreferrer"
                    className="hd-btn d-inline-flex align-items-center rounded-pill text-decoration-none"
                >
                    Linked in
                    <i className="fa-brands fa-linkedin"></i>
                </a>

                <a href="#projects" className="hd-btn d-inline-flex align-items-center rounded-pill text-decoration-none">
                    Show my work
                    <span
                        className="hd-arrow d-inline-flex align-items-center justify-content-center flex-shrink-0 rounded-circle"
                        aria-hidden="true"
                    >
                        <svg viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M1.5 6.5L6.5 1.5M4 1.5h2.5v2.5" />
                        </svg>
                    </span>
                </a>
            </div>
        </section>
    );
};

export default Hero;