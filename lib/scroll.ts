/**
 * Single shared scroll listener (passive, `requestAnimationFrame` throttled)
 * for all scroll-linked effects. No per-component scroll listeners.
 *
 * Reads (scrollY, rects, viewport) are batched first; writes
 * (`style.setProperty`, listener callbacks) happen afterwards inside the same
 * `rAF`, never interleaved with reads.
 */

import { clamp } from "./motion";

export interface ScrollFrame {
  scrollY: number;
  /** 0..1 overall document progress. */
  progress: number;
  viewportHeight: number;
  scrollHeight: number;
}

type ScrollListener = (frame: ScrollFrame) => void;

interface ParallaxEntry {
  el: HTMLElement;
  varName: string;
  max: number;
  originCss?: string;
}

const listeners = new Set<ScrollListener>();
const parallaxEntries = new Set<ParallaxEntry>();

let scheduled = false;
let started = false;

function dispatch(): void {
  scheduled = false;

  const scrollY = window.scrollY;
  const viewportHeight = window.innerHeight;
  const scrollHeight = document.documentElement.scrollHeight;
  const maxScroll = scrollHeight - viewportHeight;
  const progress = maxScroll > 0 ? clamp(scrollY / maxScroll, 0, 1) : 0;
  const frame: ScrollFrame = { scrollY, progress, viewportHeight, scrollHeight };

  // ---- reads first ----
  const parallaxReads: Array<{ entry: ParallaxEntry; rect: DOMRect }> = [];
  for (const entry of parallaxEntries) {
    parallaxReads.push({ entry, rect: entry.el.getBoundingClientRect() });
  }

  // ---- writes ----
  for (const listener of listeners) listener(frame);

  for (const { entry, rect } of parallaxReads) {
    // progress through viewport: 0 entering at bottom → 1 leaving at top
    const t = clamp((viewportHeight - rect.top) / (viewportHeight + rect.height), 0, 1);
    const shift = (t - 0.5) * 2 * entry.max;
    entry.el.style.setProperty(entry.varName, `${shift.toFixed(2)}px`);
  }
}

function schedule(): void {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(dispatch);
}

function ensureStarted(): void {
  if (started || typeof window === "undefined") return;
  started = true;
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  schedule();
}

/** Subscribe to scroll frames (rAF throttled, shared listener). Returns cleanup. */
export function onScrollFrame(listener: ScrollListener): () => void {
  ensureStarted();
  listeners.add(listener);
  // fire once so subscribers can sync
  schedule();
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Register an element for scroll-linked parallax; sets `varName` on the
 * element in px. `max` = peak shift in px. Returns cleanup.
 */
export function registerScrollParallax(
  el: HTMLElement,
  { varName = "--parallax-y", max = 16 }: { varName?: string; max?: number } = {},
): () => void {
  ensureStarted();
  const entry: ParallaxEntry = { el, varName, max };
  parallaxEntries.add(entry);
  schedule();
  return () => {
    parallaxEntries.delete(entry);
  };
}

/* ------------------------------ Reveals ------------------------------ */

let revealObserver: IntersectionObserver | null = null;
let revealObserverUnsupported = false;

/** Shared singleton IntersectionObserver; reveals once, never replays. */
export function observeReveal(el: Element): () => void {
  if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
    el.setAttribute("data-in", "");
    return () => {};
  }

  if (!revealObserver && !revealObserverUnsupported) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target;
            target.setAttribute("data-in", "");
            revealObserver?.unobserve(target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
  }

  if (!revealObserver) {
    revealObserverUnsupported = true;
    el.setAttribute("data-in", "");
    return () => {};
  }

  revealObserver.observe(el);
  return () => revealObserver?.unobserve(el);
}
