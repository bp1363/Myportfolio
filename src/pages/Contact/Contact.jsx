import React from "react";
import styles from "./Contact.module.css";
import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from "react-icons/fa";

const contacts = [
  { label: "Email", value: "brajpal1363@gmail.com", href: "mailto:brajpal1363@gmail.com", Icon: FaEnvelope, note: "Best way to reach me" },
  { label: "Phone", value: "+91 7017237368", href: "tel:+917017237368", Icon: FaPhone, note: "Let's have a conversation" },
  { label: "LinkedIn", value: "Connect with me", href: "https://www.linkedin.com/in/brajpal-singh-2098a8157/", Icon: FaLinkedin, note: "Professional network", external: true },
  { label: "GitHub", value: "View my projects", href: "https://github.com/bp1363", Icon: FaGithub, note: "Code & collaborations", external: true }
];

export default function Contact() {
  return (
    <section className={styles.contact} id="contact">
      <div className={styles.container}>
        <div className={styles.contactPanel}>
          <div className={styles.glow} />
          <span className={styles.kicker}>HAVE A PROJECT IN MIND?</span>
          <h2>Let's make<br /><span>something great.</span></h2>
          <p>I'm currently open to Full Stack, Frontend, and Backend Developer opportunities. Feel free to reach out to discuss a project, collaboration, or job opportunity.</p>
          <a className={styles.emailButton} href="mailto:brajpal1363@gmail.com">Start a conversation <span>↗</span></a>
        </div>
        <div className={styles.contactGrid}>
          {contacts.map(({ label, value, href, Icon, note, external }) => (
            <a className={styles.contactCard} href={href} key={label}
              target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
              <span className={styles.icon}><Icon /></span>
              <span className={styles.contactText}><strong>{label}</strong><small>{value}</small><i>{note}</i></span>
              <span className={styles.arrow}>↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
