import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "../css/nav.css";

const navLinks = [
  { label: "Home", href: "/", icon: "fa-solid fa-house" },
  { label: "About", href: "/#about", icon: "fa-regular fa-circle-user" },
  { label: "Skills", href: "/skill", icon: "fa-solid fa-border-all" },
  { label: "Projects", href: "/#projects", icon: "fa-regular fa-folder-open" },
  { label: "Contact", href: "/#contact", icon: "fa-regular fa-envelope" },
];

const menuPages = [
  { label: "Arcade", href: "/arcade", icon: "fa-solid fa-gamepad" },
  { label: "Reading Club", href: "/books", icon: "fa-solid fa-book" },
];

const AppLink = ({ to, ...props }) =>
  to.includes("#") ? <Link to={to} {...props} /> : <NavLink to={to} end={to === "/"} {...props} />;

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const menuRef = useRef(null);
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, hash, key]);

  useEffect(() => {
    const handleScroll = () => {
      const aboutSection = document.getElementById("about");
      if (!aboutSection) {
        setVisible(true);
        return;
      }
      const aboutTop = aboutSection.getBoundingClientRect().top + window.scrollY;
      const currentScrollY = window.scrollY;
      setVisible(currentScrollY < aboutTop || currentScrollY < lastScrollY.current);
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    const handleKey = (e) => e.key === "Escape" && setMenuOpen(false);

    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!visible) setMenuOpen(false);
  }, [visible]);

  return (
    <nav className={`navbar ${visible ? "" : "navbar--hidden"}`}>
      <div className="d-flex align-items-center justify-content-between gap-3 w-100">
        <Link to="/" className="d-flex flex-shrink-0" onClick={() => setMenuOpen(false)} aria-label="Home">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 230" width="50" height="45" fill="none">
            <defs>
              <linearGradient id="left" x1="25" y1="210" x2="100" y2="35" gradientUnits="userSpaceOnUse">
                <stop stopColor="#60A5FA" />
                <stop offset=".55" stopColor="#3B82F6" />
                <stop offset="1" stopColor="#1D4ED8" />
              </linearGradient>

              <linearGradient id="innerL" x1="95" y1="35" x2="160" y2="210" gradientUnits="userSpaceOnUse">
                <stop stopColor="#1E40AF" />
                <stop offset=".5" stopColor="#1D4ED8" />
                <stop offset="1" stopColor="#2563EB" />
              </linearGradient>

              <linearGradient id="innerR" x1="160" y1="210" x2="225" y2="35" gradientUnits="userSpaceOnUse">
                <stop stopColor="#2563EB" />
                <stop offset=".55" stopColor="#3B82F6" />
                <stop offset="1" stopColor="#60A5FA" />
              </linearGradient>

              <linearGradient id="right" x1="225" y1="35" x2="285" y2="210" gradientUnits="userSpaceOnUse">
                <stop stopColor="#60A5FA" />
                <stop offset=".45" stopColor="#3B82F6" />
                <stop offset="1" stopColor="#1D4ED8" />
              </linearGradient>
            </defs>

            <g strokeWidth="62" strokeLinecap="round">
              <path d="M98 45 L160 185" stroke="url(#innerL)" />
              <path d="M222 45 L284 185" stroke="url(#right)" />
              <path d="M36 185 L98 45" stroke="url(#left)" />
              <path d="M160 185 L222 45" stroke="url(#innerR)" />
            </g>
          </svg>
        </Link>

        <ul className="nav flex-nowrap d-none d-lg-flex flex-grow-1 justify-content-center gap-4">
          {navLinks.map((link) => (
            <li key={link.label}>
              <AppLink to={link.href} className="nav-link d-flex align-items-center gap-2">
                <i className={link.icon} aria-hidden="true"></i>
                {link.label}
              </AppLink>
            </li>
          ))}
        </ul>

        <div className="d-flex align-items-center gap-3 flex-shrink-0">
          <button
            className={`theme-toggle-btn ${darkMode ? "active" : ""}`}
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
          >
            <div className="toggle-circle">
              <i className={`fa-solid ${darkMode ? "fa-sun" : "fa-moon"}`}></i>
            </div>
          </button>

          <div className="vr align-self-center" style={{ height: 28 }}></div>

          <div className="dropdown" ref={menuRef}>
            <button
              className={`menu-btn d-flex align-items-center justify-content-center p-0 ${menuOpen ? "is-open" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
              aria-expanded={menuOpen}
            >
              <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`}></i>
            </button>

            <ul
              className={`dropdown-menu dropdown-menu-end mt-3 ${menuOpen ? "show" : ""}`}
              data-bs-popper="static"
            >
              {navLinks.map((link) => (
                <li key={link.label} className="d-lg-none">
                  <AppLink
                    to={link.href}
                    className="dropdown-item d-flex align-items-center gap-2"
                    onClick={() => setMenuOpen(false)}
                  >
                    <i className={link.icon} aria-hidden="true"></i>
                    {link.label}
                  </AppLink>
                </li>
              ))}
              <li className="d-lg-none"><hr className="dropdown-divider" /></li>

              {menuPages.map((page) => (
                <li key={page.href}>
                  <AppLink
                    to={page.href}
                    className="dropdown-item d-flex align-items-center gap-2"
                    onClick={() => setMenuOpen(false)}
                  >
                    <i className={page.icon} aria-hidden="true"></i>
                    {page.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;