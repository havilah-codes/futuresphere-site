import { closingCta } from "@/lib/content";
import { staggerDelay } from "@/lib/motion";
import { Button } from "./Button";
import { Reveal } from "./Reveal";
import styles from "./ClosingCta.module.css";

/** Dark closing CTA. Headline reveals line by line; primary button sheen + press. */
export function ClosingCta() {
  // split the two-sentence headline into lines
  const lines = closingCta.heading.split(/(?<=\.)\s+/);

  return (
    <section className={`dark ${styles.close}`}>
      <div className="w">
        <h2 className={styles.heading}>
          {lines.map((line, i) => (
            <Reveal as="span" className={styles.line} key={line} delay={staggerDelay(i, 80)}>
              {line}
            </Reveal>
          ))}
        </h2>
        <div className={styles.cta}>
          <Reveal as="div" delay={160}>
            <Button href={closingCta.primaryCta.href} className={styles.sheenButton}>
              {closingCta.primaryCta.label}
            </Button>
          </Reveal>
          <Reveal as="div" delay={240}>
            <Button href={closingCta.secondaryCta.href} variant="outline">
              {closingCta.secondaryCta.label}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
