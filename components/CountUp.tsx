"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "@/lib/motion";
import { useCountUp } from "@/lib/useCountUp";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface CountUpProps {
  /** Full display value, e.g. `2,000+`, `150+`, `90%`. Final value is in server HTML. */
  value: string;
  duration?: number;
}

const NUMERIC = /\d[\d,]*/;

/**
 * Number that counts up once when its band is ~40% visible.
 * Prefix / suffix (e.g. `+`, `%`) are preserved; digits render with
 * `font-variant-numeric: tabular-nums`. Final value rendered on the server;
 * instant final value under reduced motion.
 */
export function CountUp({ value, duration = motion.durations.countUp }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);
  const reduced = useReducedMotion();

  const match = value.match(NUMERIC);
  const numeric = match ? Number.parseInt(match[0].replace(/,/g, ""), 10) : 0;
  const matchIndex = match?.index ?? 0;
  const matchText = match?.[0] ?? "";
  const prefix = match ? value.slice(0, matchIndex) : "";
  const suffix = match ? value.slice(matchIndex + matchText.length) : "";

  const animated = useCountUp(numeric, { duration, active: inView && !reduced });
  const lit = inView && !reduced ? animated : numeric;
  const shown = match ? `${prefix}${lit.toLocaleString("en-US")}${suffix}` : value;

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      return; // rendered value already shows final
    }

    // trigger when ~40% visible
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <span
      ref={ref}
      style={{ fontVariantNumeric: "tabular-nums" }}
    >
      {match && !reduced ? shown : value}
    </span>
  );
}
