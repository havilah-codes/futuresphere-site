import type { AudienceCard } from "@/lib/content";
import { audienceCards } from "@/lib/content";
import { staggerDelay } from "@/lib/motion";
import { IsoCubes } from "./IsoCubes";
import { SpotlightCard } from "./Spotlight";
import styles from "./AudienceCards.module.css";

/**
 * Three audience cards. Reveal with stagger; hover lift + cursor spotlight
 * (pointer devices); isometric cubes assemble on enter + gentle float.
 */
export function AudienceCards({ cards = audienceCards }: { cards?: AudienceCard[] }) {
  return (
    <div className={styles.pil}>
      {cards.map((card, index) => (
        <SpotlightCard key={card.title} className={styles.card} delay={staggerDelay(index, 70)}>
          <IsoCubes
            className={styles.icon}
            positions={card.cubes.map(({ dx, dy }) => ({ cx: 60 + dx, cy: 58 + dy }))}
          />
          <h3>{card.title}</h3>
          <p>{card.description}</p>
          <a className={styles.lk} href={card.link.href}>
            {card.link.label}
          </a>
        </SpotlightCard>
      ))}
    </div>
  );
}
