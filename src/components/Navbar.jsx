import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../CSS/Navbar.css";

const links = [
  { label: "Home", to: "#home" },
  { label: "Projects", to: "#projects" },
  { label: "Experience", to: "#experience" },
  { label: "Gallery", to: "#gallery" },
  { label: "Skills", to: "#skills" },
  { label: "Certificates", to: "#certificates" },
  { label: "Resume", to: "#resume" },
  { label: "About Me", to: "#about" },
  { label: "Contact", to: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [active, setActive] = useState("#home");

  const navRef = useRef(null);
  const linksRef = useRef(null);

  const checkOverflow = () => {
    if (window.innerWidth <= 768) {
      setShowButton(true);
      return;
    }

    if (!navRef.current || !linksRef.current) return;

    // Detect overflow inside links container so items never wrap into a second row.
    setShowButton(linksRef.current.scrollWidth > linksRef.current.clientWidth);
  };

  useEffect(() => {
    checkOverflow();
    const handleResize = () => {
      checkOverflow();
      if (window.innerWidth > 768) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = links.map((l) => document.querySelector(l.to));

      sections.forEach((sec) => {
        if (!sec) return;

        const rect = sec.getBoundingClientRect();

        if (rect.top <= window.innerHeight / 2 && rect.bottom >= 0) {
          setActive("#" + sec.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleClick = (id) => {
    setActive(id);
    setIsOpen(false);
    document.body.style.overflow = "";

    const el = document.querySelector(id);

    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <>
      <nav ref={navRef} className="nav-shell">
        <div className="brand">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="brand-mark"
          >
            SK
          </motion.div>

          <div className="brand-copy">
            <h1>Sachin Kumar</h1>
            <div>Full Stack Dev • Data Analyst</div>
          </div>
        </div>

        <div ref={linksRef} className="nav-links" style={{ display: showButton ? "none" : "flex" }}>
          {links.map((l) => (
            <a
              key={l.to}
              href={l.to}
              onClick={(e) => {
                e.preventDefault();
                handleClick(l.to);
              }}
              className={`nav-link${active === l.to ? " is-active" : ""}`}
            >
              {l.label}
            </a>
          ))}
        </div>

        {showButton && (
          <button
            type="button"
            className="mobile-btn"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        )}
      </nav>

      <AnimatePresence>
        {isOpen && showButton && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="mobile-menu"
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <button onClick={() => setIsOpen(false)} className="mobile-menu__close" aria-label="Close menu">
              ✕
            </button>

            {links.map((l) => (
              <a
                key={l.to}
                href={l.to}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(l.to);
                }}
                className={`mobile-menu__link${active === l.to ? " is-active" : ""}`}
              >
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}