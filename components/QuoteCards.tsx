import { quoteCards } from "@/lib/content";
import { staggerDelay } from "@/lib/motion";
import { Reveal } from "./Reveal";
import styles from "./QuoteCards.module.css";

/** Two large saturated cards: one lime, one mint. Rise + fade; avatar scales in; hover lift. */
export function QuoteCards() {
  return (
    <section className="light" id="stories" style={{ paddingTop: 0 }}>
      <div className="w">
        <div className={styles.qs}>
          {quoteCards.map((card, index) => (
            <Reveal
              as="blockquote"
              key={card.quote}
              style={{ background: card.background }}
              delay={staggerDelay(index, 80)}
              y={24}
            >
              <p>{card.quote}</p>
              <footer>
                {/* `.av` dashed portrait-placeholder circle. TODO: real portrait. */}
                <span className={styles.av} role="img" aria-label="Portrait placeholder" />
                {card.attribution}
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
