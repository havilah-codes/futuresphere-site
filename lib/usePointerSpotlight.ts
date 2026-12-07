"use client";

import { useEffect, useRef } from "react";

/**
 * Sets `--mx` / `--my` (percent) on an element from pointer position,
 * `requestAnimationFrame` throttled. Only active on pointer-capable devices
 * (`@media (hover: hover) and (pointer: fine)`).
 */
export function usePointerSpotlight<T extends HTMLElement>(forwardedRef?: React.RefObject<T | null>) {
  const internalRef = useRef<T>(null);
  const ref = forwardedRef ?? internalRef;

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined" || !window.matchMedia) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let pending = false;
    let lastX = 0;
    let lastY = 0;
    let rafId = 0;

    const apply = () => {
      pending = false;
      const rect = el.getBoundingClientRect(); // read
      if (rect.width === 0 || rect.height === 0) return;
      const mx = Math.min(100, Math.max(0, ((lastX - rect.left) / rect.width) * 100));
      const my = Math.min(100, Math.max(0, ((lastY - rect.top) / rect.height) * 100));
      el.style.setProperty("--mx", `${mx.toFixed(2)}%`); // writes
      el.style.setProperty("--my", `${my.toFixed(2)}%`);
    };

    const onMove = (event: PointerEvent) => {
      lastX = event.clientX;
      lastY = event.clientY;
      if (pending) return;
      pending = true;
      rafId = requestAnimationFrame(apply);
    };

    const onLeave = () => {
      // return spotlight to centre on leave
      lastX = -1;
      lastY = -1;
      if (pending) cancelAnimationFrame(rafId);
      pending = false;
      el.style.setProperty("--mx", "50%");
      el.style.setProperty("--my", "50%");
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (pending) cancelAnimationFrame(rafId);
    };
  }, [ref]);

  return ref;
}
