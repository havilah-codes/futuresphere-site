"use client";

import { useEffect, useRef } from "react";
import { clamp, motion, round2 } from "@/lib/motion";
import { observeReveal, onScrollFrame } from "@/lib/scroll";
import { usePauseWhenOffscreen } from "@/lib/usePauseWhenOffscreen";
import { useReducedMotion } from "@/lib/useReducedMotion";
import styles from "./WaveRibbon.module.css";

/**
 * Falling-waves ribbon.
 *
 * An absolutely positioned SVG layer on the right of the stage (~78% width,
 * bleeding off the right edge), spanning the hero AND the logo strip.
 *
 * Geometry (unchanged, copied exactly from inspo.html):
 * 5 bundles × 36 thin (~1.2px) Béziers; per-bundle ~70px/0.16 blurred glow;
 * one thick (90/0.3) glow; lime→teal→deep-teal vertical gradient; blur
 * filter region 200%; horizontal + vertical masks; hard clip at stage.
 * All output deterministic, rounded to 2dp, no randomness.
 *
 * Motion (add-on): per-bundle fade-in + translateY entrance, staggered;
 * per-bundle drift (8s / 9.5s / 11s / 12.5s / 14s; phases; ~14px,18px);
 * scroll parallax on `.rb` (0.12× scroll, translateY); desktop pointer
 * parallax ±8px per bundle with per-bundle depth; pause `.drift` when
 * offscreen; honour prefers-reduced-motion.
 */

const VIEW_WIDTH = 900;
const VIEW_HEIGHT = 800;
const BUNDLES = 5;
const THIN_PATHS_PER_BUNDLE = 36;
const BUNDLE_OFFSET = 190;
const BUNDLE_BASE = -60;
const PHASE_STEP = 23;

function mainGlowPath(): string {
  return "M300 -60 C80 200 560 380 320 560 S190 760 300 880";
}

function bundleGlowPath(b: number): string {
  return [
    `M${round2(b + 200)} -60`,
    `C${round2(b - 20)} 200 ${round2(b + 420)} 380 ${round2(b + 220)} 560`,
    `S${round2(b + 60)} 760 ${round2(b + 190)} 880`,
  ].join(" ");
}

function thinPath(b: number, i: number, ph: number): string {
  const o = i * 3.2;
  return [
    `M${round2(b + 130 + o)} -40`,
    `C${round2(b - 60 + i * 6 + ph / 3)} 200 ${round2(b + 330 - i * 4)} 380 ${round2(b + 150 + i * 2.6)} 560`,
    `S${round2(b - 40 + i * 5)} 760 ${round2(b + 120 + o)} 860`,
  ].join(" ");
}

function thinOpacity(i: number, r: number): number {
  return round2((0.1 + i * 0.014) * (r % 2 ? 0.8 : 1));
}

interface ThinPath {
  d: string;
  opacity: number;
}

interface Bundle {
  glow: string;
  thin: ThinPath[];
}

export function generateWaveRibbon(): { mainGlow: string; bundles: Bundle[] } {
  const bundles: Bundle[] = [];
  for (let r = 0; r < BUNDLES; r++) {
    const b = r * BUNDLE_OFFSET + BUNDLE_BASE;
    const ph = r * PHASE_STEP;
    const thin: ThinPath[] = [];
    for (let i = 0; i < THIN_PATHS_PER_BUNDLE; i++) {
      thin.push({ d: thinPath(b, i, ph), opacity: thinOpacity(i, r) });
    }
    bundles.push({ glow: bundleGlowPath(b), thin });
  }
  return { mainGlow: mainGlowPath(), bundles };
}

/** Per-bundle drift: duration + phase; amplitude comes from keyframes (~14px,18px). */
const DRIFT_DURATIONS = [8, 9.5, 11, 12.5, 14];
const DRIFT_PHASES = [0, -2.4, -1.1, -3.3, -1.8];

export function WaveRibbon() {
  const { mainGlow, bundles } = generateWaveRibbon();
  const rbRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  usePauseWhenOffscreen(rbRef);

  useEffect(() => {
    const el = rbRef.current;
    if (!el) return;

    const bundleNodes = Array.from(el.querySelectorAll<SVGGElement>(`.${styles.bundle}`));

    if (reduced) {
      // show final state; no parallax, no infinite loops
      for (const node of bundleNodes) node.setAttribute("data-in", "");
      el.style.setProperty("--scroll-y", "0px");
      return;
    }

    /* scroll reveal per bundle + scroll parallax on `.rb` */
    const revealCleanups = bundleNodes.map((node) => observeReveal(node));

    const unsubscribeScroll = onScrollFrame(({ scrollY }) => {
      const shift = -scrollY * motion.distances.waveScrollSpeed;
      el.style.setProperty("--scroll-y", `${round2(shift)}px`); // writes in rAF
    });

    /* desktop pointer parallax ±8px per bundle, per-bundle depth */
    let pointerPending = false;
    let pointerX = 0;
    let pointerY = 0;
    let rafId = 0;

    const pointerFine =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const applyPointer = () => {
      pointerPending = false;
      const rect = el.getBoundingClientRect(); // reads
      if (rect.width === 0 || rect.height === 0) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const px = clamp((pointerX - cx) / rect.width, -1, 1);
      const py = clamp((pointerY - cy) / rect.height, -1, 1);
      const max = motion.distances.wavePointerParallax;
      bundleNodes.forEach((node, i) => {
        const depth = 0.35 + i * 0.12; // per-bundle depth
        node.style.setProperty("--wp-x", `${round2(px * max * depth)}px`); // writes
        node.style.setProperty("--wp-y", `${round2(py * max * depth)}px`);
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (pointerPending) return;
      pointerPending = true;
      rafId = requestAnimationFrame(applyPointer);
    };
    const onPointerLeave = () => {
      if (pointerPending) cancelAnimationFrame(rafId);
      pointerPending = false;
      bundleNodes.forEach((node) => {
        node.style.setProperty("--wp-x", "0px");
        node.style.setProperty("--wp-y", "0px");
      });
    };

    if (pointerFine) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave, { passive: true });
    }

    return () => {
      for (const cleanup of revealCleanups) cleanup();
      unsubscribeScroll();
      if (pointerFine) {
        window.removeEventListener("pointermove", onPointerMove);
        document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      }
      if (pointerPending) cancelAnimationFrame(rafId);
    };
  }, [reduced]);

  return (
    <div className={styles.rb} ref={rbRef} aria-hidden="true">
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        preserveAspectRatio="xMidYMid slice"
        className={styles.svg}
      >
        <defs>
          <linearGradient
            id="fs-wave-gradient"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="0"
            y2={VIEW_HEIGHT}
          >
            <stop offset="0" stopColor="#8dc63f" style={{ stopColor: "var(--wave-1, #8dc63f)" }} />
            <stop offset=".55" stopColor="#3fb6b0" style={{ stopColor: "var(--wave-2, #3fb6b0)" }} />
            <stop offset="1" stopColor="#1d6f78" style={{ stopColor: "var(--wave-3, #1d6f78)" }} />
          </linearGradient>
          <filter id="fs-wave-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="28" />
          </filter>
        </defs>
        {bundles.map((bundle, r) => (
          <g
            key={`bundle-${r}`}
            className={styles.bundle}
            data-reveal=""
            style={
              {
                "--reveal-delay": `${r * 80}ms`,
                "--reveal-y": "24px",
              } as React.CSSProperties
            }
          >
            <g
              className={styles.drift}
              style={{
                animationDuration: `${DRIFT_DURATIONS[r]}s`,
                animationDelay: `${DRIFT_PHASES[r]}s`,
              }}
            >
              <g className={styles.parallax}>
                {r === 0 ? (
                  <path
                    d={mainGlow}
                    stroke="url(#fs-wave-gradient)"
                    strokeWidth={90}
                    fill="none"
                    opacity={0.3}
                    filter="url(#fs-wave-blur)"
                  />
                ) : null}
                <path
                  d={bundle.glow}
                  stroke="url(#fs-wave-gradient)"
                  strokeWidth={70}
                  fill="none"
                  opacity={0.16}
                  filter="url(#fs-wave-blur)"
                />
                {bundle.thin.map((path, i) => (
                  <path
                    key={`thin-${r}-${i}`}
                    d={path.d}
                    stroke="url(#fs-wave-gradient)"
                    strokeWidth={1.2}
                    fill="none"
                    opacity={path.opacity}
                  />
                ))}
              </g>
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
