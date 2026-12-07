import styles from "./SalesChart.module.css";

interface SalesChartProps {
  /** Bar heights in percent (0–100). */
  bars: number[];
  /** Accessible label. */
  label: string;
}

/**
 * Rising-sales bar chart. Bars render at final `height`; under motion each bar
 * grows from `scaleY(0)` with `transform-origin: bottom`, staggered 70ms,
 * ease-out. No `height` animation.
 */
export function SalesChart({ bars, label }: SalesChartProps) {
  return (
    <div className={styles.chart} role="img" aria-label={label}>
      {bars.map((height, i) => (
        <i key={i} style={{ height: `${height}%`, ["--i" as string]: i }} />
      ))}
    </div>
  );
}
