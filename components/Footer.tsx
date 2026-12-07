import Image from "next/image";
import { eventNews, footerCopyright, footerPrograms, site } from "@/lib/content";
import { EventNewsletter } from "./EventNewsletter";
import { Reveal, RevealGroup } from "./Reveal";
import styles from "./Footer.module.css";

/** Dark footer: brand blurb, program links, contact, event-news. Simple fade-up reveal per column. */
export function Footer() {
  return (
    <footer className={`dark ${styles.footer}`}>
      <div className="w">
        <RevealGroup className={styles.fc} stagger={70} y={24}>
          <div>
            <a className={styles.logo} href="#top" aria-label={site.wordmark}>
              <Image
                src="/future-sphere-logo-DILhcUoV.webp"
                alt={site.wordmark}
                width={211}
                height={82}
                className={styles.logoImg}
              />
            </a>
            <p>{site.tagline}</p>
          </div>
          <div>
            <h3>Programs</h3>
            <ul>
              {footerPrograms.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul>
              <li>{site.phones[0]}</li>
              {/* TODO: replace hello@yourdomain.com with the real domain email. */}
              <li>{site.email}</li>
            </ul>
          </div>
          <div>
            <h3>{eventNews.heading}</h3>
            <EventNewsletter />
          </div>
        </RevealGroup>
        <Reveal as="p" className={styles.copyright} variant="fade" delay={80}>
          {footerCopyright}
        </Reveal>
      </div>
    </footer>
  );
}
