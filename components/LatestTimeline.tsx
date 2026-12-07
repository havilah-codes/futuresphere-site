import { latest, timelineItems } from "@/lib/content";
import { staggerDelay } from "@/lib/motion";
import { Reveal } from "./Reveal";
import styles from "./LatestTimeline.module.css";

/**
 * Four-item dated timeline. Per item, in sequence: hairline draws left→right
 * (`scaleX`), lime dot pops in (`pop`), text fades up after the dot.
 */
export function LatestTimeline() {
  return (
    <section className="light" id="latest">
      <div className="w">
        <Reveal as="h2" delay={0}>
          {latest.heading}
        </Reveal>
        <div className={styles.news}>
          {timelineItems.map((item, index) => (
            <Reveal as="article" key={item.title} delay={staggerDelay(index, 80)} y={16}>
              <small>{item.date}</small>
              <h3>{item.title}</h3>
              <p className={styles.mute}>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
