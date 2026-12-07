"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "./motion";

export interface UseCountUpOptions {
  duration?: number;
  /** When `true`, runs once. Defaults `false`. */
  active?: boolean;
}

/**
 * Animated number. Server-rendered final value; when `active`, counts up once
 * from 0 to `target` over `duration` ms with an ease-out-expo curve.
 * Under reduced motion the final value shows immediately.
 */
export function useCountUp(target: number, { duration = motion.durations.countUp, active = false }: UseCountUpOptions = {}): number {
  const [value, setValue] = useState(target);
  const reducedRef = useRef(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
  }, []);

  useEffect(() => {
    if (!active) return;
    if (reducedRef.current) {
      setValue(target);
      return;
    }

    let rafId = 0;
    let cancelled = false;
    const start = performance.now();
    setValue(0);

    const tick = (now: number) => {
      if (cancelled) return;
      const t = Math.min(1, (now - start) / duration);
      const eased = motion.easings.outExpo(t);
      setValue(Math.round(target * eased));
      if (t < 1) rafId = requestAnimationFrame(tick);
      else setValue(target);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [active, target, duration]);

  return value;
}
