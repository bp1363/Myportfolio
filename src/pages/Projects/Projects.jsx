import React from "react";
import styles from "./Projects.module.css";

const projects = [
  {
    number: "01", category: "AI / RECRUITMENT", title: "ScreenX",
    subtitle: "AI-Powered HR Dashboard",
    description: "A modern HR dashboard for AI-powered resume screening and candidate management. Includes recruitment analytics, candidate tracking, filtering, pagination and interactive visualizations.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite", "React Router", "Recharts"],
    demo: null, github: "https://github.com/bp1363/ScreenX", featured: true, visual: "screen"
  },
  {
    number: "02", category: "FULL STACK / BOOKINGS", title: "Hotel Booking Platform",
    subtitle: "A complete booking experience",
    description: "A full-stack hotel booking application with authentication, room management, booking workflows and secure payment gateway integration using Razorpay.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Razorpay"],
    demo: "https://hotel-rbs-five.vercel.app/", github: "https://github.com/bp1363/HotelRBS", visual: "hotel"
  },
  {
    number: "03", category: "MARKETPLACE / SERVICES", title: "Digital Kabadiwala",
    subtitle: "Making waste collection simpler",
    description: "A waste collection platform connecting users with local collectors, featuring pickup scheduling, collector dashboards, earnings tracking and responsive interfaces.",
    tech: ["React", "Node.js", "MongoDB", "REST APIs"],
    demo: "https://kabadiwala-main.vercel.app/", github: "https://github.com/bp1363/kabadibala-frontend", visual: "market"
  }
];

function ProjectVisual({ type, number }) {
  return (
    <div className={`${styles.visual} ${styles[type]}`} aria-hidden="true">
      <div className={styles.visualWindow}>
        <div className={styles.windowBar}><span /><span /><span /><i>{number} / PROJECT PREVIEW</i></div>
        {type === "screen" ? (
          <div className={styles.dashboard}>
            <div className={styles.dashSide}><b>screen<span>X</span></b><i /><i /><i /><i /></div>
            <div className={styles.dashMain}><strong>Overview</strong><div className={styles.dashStats}><i /><i /><i /></div><div className={styles.dashChart}><span /><span /><span /><span /><span /><span /><span /></div><div className={styles.dashRows}><i /><i /><i /></div></div>
          </div>
        ) : type === "hotel" ? (
          <div className={styles.hotelPreview}><div className={styles.hotelNav}>STAY<span>WELL</span><i>Find your stay</i></div><div className={styles.hotelHero}><small>YOUR NEXT GETAWAY</small><b>Find a place<br />to <em>belong.</em></b><span>Explore stays made for you</span></div><div className={styles.hotelTiles}><i /><i /><i /></div></div>
        ) : (
          <div className={styles.marketPreview}><div className={styles.marketHead}>♻ <b>Digital Kabadiwala</b><span>●</span></div><div className={styles.marketHero}><small>SELL SMART. RECYCLE BETTER.</small><b>Give waste<br />a new <em>purpose.</em></b><i>Schedule a pickup ↗</i></div><div className={styles.marketStats}><i /><i /><i /></div></div>
        )}
      </div>
      <span className={styles.visualNumber}>{number}</span>
    </div>
  );
}

export default function Projects() {
  return (
    <section className={styles.projects} id="projects">
      <div className={styles.container}>
        <div className={styles.header}>
          <div><span className={styles.kicker}>SELECTED WORK / 2024—2026</span><h2>Things I've <span>built.</span></h2></div>
          <p>A selection of projects demonstrating my experience across frontend, backend and full stack development.</p>
        </div>
        <div className={styles.projectList}>
          {projects.map((project) => (
            <article className={`${styles.project} ${project.featured ? styles.featured : ""}`} key={project.number}>
              <ProjectVisual type={project.visual} number={project.number} />
              <div className={styles.details}>
                <div className={styles.projectMeta}><span>{project.category}</span>{project.featured && <span className={styles.featuredLabel}>FEATURED</span>}</div>
                <h3>{project.title}</h3><h4>{project.subtitle}</h4>
                <p>{project.description}</p>
                <div className={styles.techStack}>{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
                <div className={styles.links}>
                  {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className={styles.liveLink}>Live Demo <span>↗</span></a>}
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.codeLink}>Source Code ↗</a>
                </div>
                {!project.demo && <small className={styles.demoNote}>Live demo link not currently available.</small>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
