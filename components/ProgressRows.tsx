import type { ProgressRow } from "@/lib/content";
import styles from "./ProgressRows.module.css";

/**
 * Course progress rows. Bars render at final value; under motion they fill
 * from `scaleX(0)` to `scaleX(var(--pct))`, staggered 90ms; percentage /
 * duration labels fade in. No `width` animation.
 */
export function ProgressRows({ rows }: { rows: ProgressRow[] }) {
  return (
    <div>
      {rows.map((row, i) => (
        <div className={styles.row} key={row.name} style={{ ["--i" as string]: i }}>
          <span>{row.name}</span>
          <div className={styles.pb}>
            <i style={{ ["--pct" as string]: row.percent / 100 }} />
          </div>
          <span className={styles.duration}>{row.duration}</span>
        </div>
      ))}
    </div>
  );
}
