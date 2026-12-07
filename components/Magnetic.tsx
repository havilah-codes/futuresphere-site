"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { clamp } from "@/lib/motion";

/**
 * Small magnetic pull (pointer devices), at most `max` px in any direction,
 * `rAF` throttled. Used on the primary hero CTA. Reduced motion + touch
 * devices: no-op. Does not move content under the cursor destructively —
 * returns to rest on leave.
 */
export function Magnetic({ children, max = 6 }: { children: ReactNode; max?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined" || !window.matchMedia) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let pending = false;
    let pointerX = 0;
    let pointerY = 0;
    let rafId = 0;

    const apply = () => {
      pending = false;
      const rect = el.getBoundingClientRect(); // read
      if (rect.width === 0 || rect.height === 0) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = clamp((pointerX - cx) / (rect.width / 2), -1, 1);
      const ny = clamp((pointerY - cy) / (rect.height / 2), -1, 1);
      const x = (nx * max).toFixed(2);
      const y = (ny * max).toFixed(2);
      el.style.transform = `translate(${x}px, ${y}px)`; // write
    };

    const onMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (pending) return;
      pending = true;
      rafId = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      if (pending) cancelAnimationFrame(rafId);
      pending = false;
      el.style.transform = "translate(0px, 0px)";
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (pending) cancelAnimationFrame(rafId);
    };
  }, [max]);

  return (
    <span ref={ref} className="magnetic">
      {children}
    </span>
  );
}
