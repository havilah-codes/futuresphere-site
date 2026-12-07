import { Button } from "./Button";
import { Magnetic } from "./Magnetic";
import { Reveal } from "./Reveal";
import { hero } from "@/lib/content";
import styles from "./Hero.module.css";

/**
 * Hero (dark). `h1` reveals line by line (24px→0, opacity, 80ms stagger,
 * hero duration); lead, CTAs, “Next cohort” chip follow with 100ms increments.
 */
export function Hero() {
  // split sentences into lines; copy unchanged
  const lines = hero.heading.split(/(?<=\.)\s+/);

  return (
    // transparent so the WaveRibbon (z-index 0) shows through; tokens from .stage.dark
    <header className={styles.hero} id="top">
      <div className={`w ${styles.inner}`}>
        <div className={styles.copy}>
          <h1>
            {lines.map((line, i) => (
              <Reveal as="span" className={styles.line} key={line} delay={i * 80} y={24} data-hero="">
                {line}
              </Reveal>
            ))}
          </h1>
          <Reveal as="p" className={`${styles.lead} ${styles.mute}`} delay={lines.length * 80 + 100} y={16}>
            {hero.lead}
          </Reveal>
          <Reveal as="div" className={styles.cta} delay={lines.length * 80 + 200} y={16}>
            <Magnetic>
              <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            </Magnetic>
            <Button href={hero.secondaryCta.href} variant="outline">
              {hero.secondaryCta.label}
            </Button>
          </Reveal>
          <Reveal as="p" className={styles.chip} delay={lines.length * 80 + 300} y={16}>
            <b>{hero.chipLabel}</b> {hero.chipText}
          </Reveal>
        </div>
      </div>
    </header>
  );
}
