import React from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <a href="#home" className={styles.brand}>Braj Pal Singh<span>.</span></a>
        <p className={styles.tagline}>Full Stack Developer · React.js · Node.js · MongoDB</p>
        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} Braj Pal Singh. All rights reserved.</p>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
