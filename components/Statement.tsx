import { statement } from "@/lib/content";
import { AudienceCards } from "./AudienceCards";
import { ScrollStatement } from "./ScrollStatement";
import styles from "./Statement.module.css";

/** Light section: two-tone statement + three audience cards. */
export function Statement() {
  return (
    <section className="light" id="paths">
      <div className="w">
        <ScrollStatement
          className={styles.stmt}
          strong={statement.strong}
          muted={statement.muted}
        />
        <AudienceCards />
      </div>
    </section>
  );
}
