import React, { useEffect, useRef, useState } from "react";
import styles from "./Navbar.module.css";
import resumePDF from "../../assets/BrajpalSingh_Backend.pdf";
import logo from "../../assets/logo.png";

const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(() => {
    const hash = window.location.hash.replace("#", "");
    return NAV_ITEMS.some((item) => item.id === hash) ? hash : "home";
  });

  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  // Navbar scroll styling
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reliable active section detection
  useEffect(() => {
    let ticking = false;

    const updateActiveSection = () => {
      const offset = window.innerHeight * 0.35;
      let currentSection = NAV_ITEMS[0].id;

      NAV_ITEMS.forEach(({ id }) => {
        const section = document.getElementById(id);

        if (section && section.getBoundingClientRect().top <= offset) {
          currentSection = id;
        }
      });

      // Ensure the last section activates at the bottom of the page
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
      ) {
        currentSection = NAV_ITEMS[NAV_ITEMS.length - 1].id;
      }

      if (activeRef.current !== currentSection) {
        activeRef.current = currentSection;
        setActive(currentSection);
        window.history.replaceState(
          null,
          "",
          `${window.location.pathname}${window.location.search}#${currentSection}`,
        );
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveSection);
        ticking = true;
      }
    };

    const onHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (NAV_ITEMS.some((item) => item.id === hash)) {
        activeRef.current = hash;
        setActive(hash);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onHashChange);

    // Check initial position after the browser restores scroll
    const initialCheck = window.setTimeout(updateActiveSection, 100);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onHashChange);
      window.clearTimeout(initialCheck);
    };
  }, []);

  // Keyboard and responsive menu controls
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    const onResize = () => {
      if (window.innerWidth > 800) setIsOpen(false);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Smooth section navigation
  const goTo = (id) => {
    const section = document.getElementById(id);

    if (!section) return;

    activeRef.current = id;
    setActive(id);
    setIsOpen(false);

    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}#${id}`,
    );

    section.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  };

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
        <nav className={styles.navbar} aria-label="Main navigation">
          <button
            className={styles.brand}
            onClick={() => goTo("home")}
            aria-label="Go to home"
          >
            <span className={styles.logoWrap}>
              <img src={logo} alt="" />
            </span>
            <span className={styles.brandText}>Braj Pal</span>
          </button>

          <ul className={styles.links}>
            {NAV_ITEMS.map(({ label, id }) => (
              <li key={id}>
                <button
                  className={`${styles.navLink} ${
                    active === id ? styles.active : ""
                  }`}
                  onClick={() => goTo(id)}
                  aria-current={active === id ? "location" : undefined}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>

          <a href={resumePDF} download className={styles.resume}>
            <span>Download CV</span>
            <span aria-hidden="true">↗</span>
          </a>

          <button
            className={`${styles.menuToggle} ${isOpen ? styles.menuOpen : ""}`}
            onClick={() => setIsOpen((value) => !value)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            <span />
            <span />
          </button>
        </nav>
      </header>

      <div
        id="mobile-navigation"
        className={`${styles.mobilePanel} ${
          isOpen ? styles.mobilePanelOpen : ""
        }`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        {NAV_ITEMS.map(({ label, id }, index) => (
          <button
            key={id}
            className={`${styles.mobileLink} ${
              active === id ? styles.active : ""
            }`}
            style={{ "--item-index": index }}
            onClick={() => goTo(id)}
            tabIndex={isOpen ? 0 : -1}
            aria-current={active === id ? "location" : undefined}
          >
            <span>0{index + 1}</span>
            {label}
            <span aria-hidden="true">↗</span>
          </button>
        ))}

        <a
          href={resumePDF}
          download
          className={styles.mobileResume}
          tabIndex={isOpen ? 0 : -1}
        >
          Download résumé ↗
        </a>
      </div>

      {isOpen && (
        <button
          className={styles.backdrop}
          onClick={() => setIsOpen(false)}
          aria-label="Close navigation"
        />
      )}
    </>
  );
}
