import React from "react";
import styles from "./Experience.module.css";

const experiences = [
  {
    date: "DEC 2025 — MAY 2026", type: "Professional Experience",
    role: "Analyst — AI/LLM Practice", company: "Innodata India Pvt. Ltd.",
    points: ["Evaluated AI/LLM model responses against quality guidelines.", "Performed quality assurance reviews and guideline-based validation.", "Worked on large-scale annotation projects to improve output accuracy."]
  },
  {
    date: "FREELANCE PROJECT", type: "Product Development",
    role: "Full Stack Developer", company: "ScreenX — AI-Powered HR Dashboard",
    points: ["Built an HR analytics dashboard and resume-screening workflow.", "Developed candidate tracking, filtering and recruitment management features.", "Worked with React, TypeScript and Tailwind CSS."]
  },
  {
    date: "INTERNSHIP", type: "Frontend Development",
    role: "Frontend Developer Intern", company: "React.js Development",
    points: ["Built responsive user interfaces using React.js.", "Integrated REST APIs and optimized application performance.", "Collaborated with development teams to deliver production-ready web applications."]
  }
];

export default function Experience() {
  return (
    <section className={styles.experience} id="experience">
      <div className={styles.container}>
        <div className={styles.header}>
          <div><span className={styles.kicker}>THE JOURNEY</span><h2>Experience & <span>growth.</span></h2></div>
          <p>From building user-facing interfaces to working with AI evaluation workflows, each experience has shaped how I approach technology and problem-solving.</p>
        </div>
        <div className={styles.timeline}>
          {experiences.map((item, index) => (
            <article className={styles.item} key={item.role}>
              <div className={styles.marker}><span>0{index + 1}</span></div>
              <div className={styles.card}>
                <div className={styles.cardTop}><span className={styles.date}>{item.date}</span><span className={styles.type}>{item.type}</span></div>
                <h3>{item.role}</h3><h4>{item.company}</h4>
                <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
