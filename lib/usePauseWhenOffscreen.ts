"use client";

import { useEffect, type RefObject } from "react";

/**
 * Sets `data-paused="true"` while `ref` is offscreen (and `"false"` while in
 * view) so CSS can pause `animation-play-state`. `attribute` defaults
 * `data-paused`. Pauses infinite animations when offscreen.
 */
export function usePauseWhenOffscreen<T extends HTMLElement>(ref: RefObject<T | null>, attribute = "data-paused"): void {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const inView = entries.some((entry) => entry.isIntersecting);
        el.setAttribute(attribute, inView ? "false" : "true");
      },
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, attribute]);
}
