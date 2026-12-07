"use client";

import { useEffect, useRef } from "react";
import { impact, impactStats } from "@/lib/content";
import { observeReveal } from "@/lib/scroll";
import { usePauseWhenOffscreen } from "@/lib/usePauseWhenOffscreen";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CountUp } from "./CountUp";
import { ImpactRays } from "./ImpactRays";
import { Reveal } from "./Reveal";
import styles from "./ImpactBand.module.css";

/**
 * Dark impact band. Radial rays draw from centre; 4 stats count up once when
 * ~40% visible; alternating ray groups shimmer (6s+, paused offscreen);
 * reduced motion → instant final state.
 */
export function ImpactBand() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  usePauseWhenOffscreen(ref);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.setAttribute("data-in", "");
      return;
    }
    return observeReveal(el);
  }, [reduced]);

  return (
    <section ref={ref} className={`dark ${styles.imp}`} data-reveal="" data-reveal-type="rise">
      <ImpactRays />
      <div className="w">
        <Reveal as="h2" className={styles.heading} delay={0}>
          {impact.heading} <span className={styles.muted}>{impact.headingMuted}</span>
        </Reveal>
        <div className={styles.num}>
          {impactStats.map((stat) => (
            <div key={stat.label}>
              <b>
                <CountUp value={stat.value} />
              </b>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
