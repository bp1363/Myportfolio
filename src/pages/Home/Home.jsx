import React, { useEffect, useRef, useState } from "react";
import styles from "./Home.module.css";
import profilePic from "../../assets/brajpic.png";
import resumePDF from "../../assets/BrajpalSingh_Backend.pdf";

const ROLES = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "React.js Developer",
  "Node.js Developer",
];

export default function Home() {
  const [displayedRole, setDisplayedRole] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timeoutRef = useRef(null);
  const visualRef = useRef(null);
  const homeRef = useRef(null);

  useEffect(() => {
    const node = homeRef.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add(styles.isVisible);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleVisualMove = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = visualRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    card.style.setProperty("--tilt-x", `${(0.5 - y) * 5}deg`);
    card.style.setProperty("--tilt-y", `${(x - 0.5) * 7}deg`);
    card.style.setProperty("--spot-x", `${x * 100}%`);
    card.style.setProperty("--spot-y", `${y * 100}%`);
  };

  const resetVisual = () => {
    const card = visualRef.current;
    if (!card) return;
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
    card.style.setProperty("--spot-x", "50%");
    card.style.setProperty("--spot-y", "50%");
  };

  const handleMagneticMove = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    button.style.setProperty("--magnetic-x", `${x * 0.08}px`);
    button.style.setProperty("--magnetic-y", `${y * 0.12}px`);
  };

  const resetMagnetic = (event) => {
    event.currentTarget.style.setProperty("--magnetic-x", "0px");
    event.currentTarget.style.setProperty("--magnetic-y", "0px");
  };

  useEffect(() => {
    const role = ROLES[roleIndex];
    if (!deleting && charIndex <= role.length) {
      timeoutRef.current = setTimeout(() => {
        setDisplayedRole(role.slice(0, charIndex));
        setCharIndex((value) => value + 1);
      }, 72);
    } else if (!deleting) {
      timeoutRef.current = setTimeout(() => setDeleting(true), 1700);
    } else if (charIndex >= 0) {
      timeoutRef.current = setTimeout(() => {
        setDisplayedRole(role.slice(0, charIndex));
        setCharIndex((value) => value - 1);
      }, 38);
    } else {
      setDeleting(false);
      setRoleIndex((value) => (value + 1) % ROLES.length);
      setCharIndex(0);
    }
    return () => clearTimeout(timeoutRef.current);
  }, [charIndex, deleting, roleIndex]);

  return (
    <section
      id="home"
      ref={homeRef}
      className={styles.home}
      aria-label="Introduction"
    >
      <div className={styles.gridPattern} aria-hidden="true" />
      <div className={styles.orbOne} aria-hidden="true" />
      <div className={styles.orbTwo} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.copy}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} /> HELLO, I'M
          </div>
          <h1>
            Braj Pal
            <br />
            <span>Singh</span>
          </h1>
          <div className={styles.roleLine}>
            <span className={styles.roleLabel}>I BUILD FOR THE WEB</span>
            <span className={styles.role}>
              {displayedRole}
              <i aria-hidden="true">|</i>
            </span>
          </div>
          <p className={styles.intro}>
            Full Stack Developer with 1.5+ years of experience building
            responsive web applications using React.js, Node.js, Express.js, and
            MongoDB. Experienced in frontend development, REST API integration,
            and AI/LLM-based projects. Passionate about delivering scalable
            solutions and exceptional user experiences.
          </p>
          <div className={styles.actions}>
            <a
              href={resumePDF}
              download
              className={styles.primaryButton}
              onPointerMove={handleMagneticMove}
              onPointerLeave={resetMagnetic}
            >
              Download Resume <span>↓</span>
            </a>
            <a
              href="#projects"
              className={styles.secondaryButton}
              onPointerMove={handleMagneticMove}
              onPointerLeave={resetMagnetic}
            >
              Explore my work <span>↗</span>
            </a>
          </div>
          <div className={styles.socialRow}>
            <span>FIND ME ON</span>
            <a
              href="https://github.com/bp1363"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <span className={styles.socialGlyph}>⌘</span>
            </a>
            <a
              href="https://www.linkedin.com/in/brajpal-singh-2098a8157/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <span className={styles.socialGlyph}>in</span>
            </a>
            <a href="mailto:brajpal1363@gmail.com" aria-label="Email">
              <span className={styles.socialGlyph}>✉</span>
            </a>
          </div>
        </div>

        <div
          className={styles.visual}
          onPointerMove={handleVisualMove}
          onPointerLeave={resetVisual}
        >
          <div className={styles.visualGlow} />
          <div className={styles.imageFrame} ref={visualRef}>
            <div className={styles.imageTop}>
              <span>PORTFOLIO / 2026</span>
              <span>01 — 05</span>
            </div>
            <img
              src={profilePic}
              alt="Portrait of Braj Pal Singh"
              className={styles.profilePic}
            />
            <div className={styles.imageBottom}>
              <span>DESIGNING · DEVELOPING · DELIVERING</span>
              <span>INDIA ↗</span>
            </div>
          </div>
          <div className={styles.availability}>
            <span className={styles.statusDot} /> OPEN TO OPPORTUNITIES
          </div>
          <div className={styles.floatCard}>
            <span className={styles.floatIcon}>✳</span>
            <div>
              <strong>Build. Ship. Improve.</strong>
              <small>Thoughtful digital products</small>
            </div>
          </div>
          <div className={styles.verticalText}>CREATIVE ENGINEERING — 2026</div>
        </div>
      </div>
      <div className={styles.bottomBar}>
        <span>
          REACT <b>·</b> NODE.JS <b>·</b> MONGODB
        </span>
        <a href="#experience" className={styles.scrollCue}>
          <span className={styles.scrollMouse} aria-hidden="true" /> SCROLL TO
          EXPLORE <span className={styles.scrollArrow}>↓</span>
        </a>
      </div>
    </section>
  );
}
