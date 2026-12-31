import React from "react";
import styles from "./About.module.css";

import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiReact,
  SiAngular,
  SiHtml5,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiFirebase,
} from "react-icons/si";

import { FaJava, FaCss3Alt } from "react-icons/fa";

const groups = [
  {
    title: "Programming Languages",
    code: "01",
    skills: [
      { name: "JavaScript", icon: SiJavascript },
      { name: "Java", icon: FaJava },
      { name: "Python", icon: SiPython },
      { name: "TypeScript", icon: SiTypescript },
    ],
  },
  {
    title: "Frontend Development",
    code: "02",
    skills: [
      { name: "React.js", icon: SiReact },
      { name: "Angular", icon: SiAngular },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Bootstrap", icon: SiBootstrap },
    ],
  },
  {
    title: "Backend Development",
    code: "03",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "Firebase", icon: SiFirebase },
    ],
  },
  {
    title: "Database & Storage",
    code: "04",
    skills: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
      { name: "PostgreSQL", icon: SiPostgresql },
    ],
  },
  {
    title: "Tools & Cloud",
    code: "05",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman },
      { name: "Vercel", icon: SiVercel },
    ],
  },
];

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <span className={styles.kicker}>A LITTLE ABOUT ME</span>
            <h2>
              Curious mind.
              <br />
              <span>Practical builder.</span>
            </h2>
          </div>

          <div className={styles.aboutCopy}>
            <p>
              I'm a Full Stack Developer with 1.5+ years of experience building
              responsive web applications and scalable backend solutions.
            </p>
            <p>
              My experience includes React.js, Angular, Node.js, Java, Python,
              REST API integration, database management and AI/LLM-based
              projects.
            </p>
            <p>
              I enjoy building scalable applications through clean code,
              intuitive interfaces and efficient system design.
            </p>
          </div>
        </div>

        <div className={styles.skillsHeading}>
          <h3>My toolkit</h3>
          <span>TECHNOLOGIES I WORK WITH</span>
        </div>

        <div className={styles.skillsGrid}>
          {groups.map((group) => (
            <article className={styles.skillCard} key={group.code}>
              <div className={styles.cardTop}>
                <span>{group.code} / CAPABILITY</span>
                <span>↗</span>
              </div>

              <h4>{group.title}</h4>

              <div className={styles.skills}>
                {group.skills.map(({ name, icon: Icon }) => (
                  <div className={styles.skillItem} key={name} title={name}>
                    <Icon className={styles.skillIcon} aria-hidden="true" />
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
