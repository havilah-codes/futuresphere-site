/**
 * Motion tokens. CSS custom properties in app/globals.css mirror these values;
 * keep both in sync. See `.kiro`-style `motion` table in the change summary.
 */

export const motion = {
  /** Durations in milliseconds. */
  durations: {
    fast: 160, // hovers
    base: 240, // UI state
    reveal: 600, // entrances
    hero: 900, // hero moments
    nav: 500, // nav intro
    countUp: 1400, // stats
    photoWipe: 700, // clip-path wipes
    heroStagger: 80, // per-line hero stagger
    maxStaggerTotal: 600, // cap per group
    reducedFade: 150, // reduced-motion opacity fade
  },
  easings: {
    /** default for entrances */
    out: "cubic-bezier(.16, 1, .3, 1)",
    inOut: "cubic-bezier(.65, 0, .35, 1)",
    /** only for small pops — dots, badges; never large elements */
    pop: "cubic-bezier(.34, 1.56, .64, 1)",
    /** count-up curve (ease-out-expo, numeric) */
    outExpo: (t: number): number => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  },
  distances: {
    revealYMin: 16,
    revealYMax: 24,
    revealY: 24, // default rise travel (16–24px)
    staggerMin: 60,
    staggerMax: 80,
    stagger: 70, // default per-item stagger (60–80ms)
    heroShift: 24,
    navShift: -8,
    dropdownShift: 4,
    menuShift: -8,
    cardLift: 4,
    buttonPress: 0.98,
    sheen: 100,
    magneticMax: 6,
    waveScrollSpeed: 0.12, // fraction of scroll speed
    wavePointerParallax: 8, // ±px per bundle
    photoParallax: 16, // ±px inner image
    quoteRise: 24,
  },
} as const;

/** Clamp a number between min and max. */
export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

/** Round to 2 decimals (SVG + transform output stability). */
export function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

/** Staggered delay in ms, capped at `motion.durations.maxStaggerTotal`. */
export function staggerDelay(index: number, perItem: number = motion.distances.stagger, base = 0): number {
  return Math.min(base + index * perItem, motion.durations.maxStaggerTotal);
}
