"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ElementType,
  type ReactElement,
  type ReactNode,
  useEffect,
  useRef,
} from "react";
import { motion, staggerDelay } from "@/lib/motion";
import { observeReveal } from "@/lib/scroll";
import { useReducedMotion } from "@/lib/useReducedMotion";

export type RevealVariant = "rise" | "wipe" | "wipe-zoom" | "fade";

interface RevealProps {
  as?: ElementType;
  children?: ReactNode;
  /** ms delay before this element's entrance. */
  delay?: number;
  /** retained for API parity with RevealGroup; unused on a single reveal. */
  stagger?: number;
  /** translateY travel in px (16–24). */
  y?: number;
  className?: string;
  style?: CSSProperties;
  /** `rise` (fade+rise) · `wipe` (clip-path) · `wipe-zoom` (clip-path + zoom) · `fade`. */
  variant?: RevealVariant;
  id?: string;
  [key: string]: unknown;
}

function useReveal(ref: React.RefObject<HTMLElement | null>, reduced: boolean) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.setAttribute("data-in", "");
      return;
    }
    // elements already in the viewport on load animate on load
    const cleanup = observeReveal(el);
    return cleanup;
  }, [reduced, ref]);
}

/** Single scroll reveal. Content is fully visible without JS; hides only after `data-motion="ready"`. */
export function Reveal({
  as: Component = "div",
  children,
  delay = 0,
  y = motion.distances.revealY,
  className,
  style,
  variant = "rise",
  stagger,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useReveal(ref, reduced);

  // `stagger` is honoured by `RevealGroup`; single reveals take `delay`.
  void stagger;

  const mergedStyle: CSSProperties = {
    ...(style ?? {}),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ["--reveal-delay" as any]: `${Math.max(0, delay)}ms`,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ["--reveal-y" as any]: `${y}px`,
  };

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Component ref={ref as any} className={className} style={mergedStyle} data-reveal="" data-reveal-type={variant} {...rest}>
      {children}
    </Component>
  );
}

interface RevealGroupProps {
  as?: ElementType;
  children?: ReactNode;
  /** base delay before first item. */
  delay?: number;
  /** per-item stagger ms (60–80, capped ~600 total). */
  stagger?: number;
  /** translateY travel in px (16–24). */
  y?: number;
  className?: string;
  variant?: RevealVariant;
}

/**
 * Reveal a group with per-item stagger. Each element child gets `[data-reveal]`
 * + `--reveal-delay` = `delay + i*stagger`, capped. Non-element children pass
 * through. Full content remains visible without JS.
 */
export function RevealGroup({
  as: Component = "div",
  children,
  delay = 0,
  stagger = motion.distances.stagger,
  y = motion.distances.revealY,
  className,
  variant = "rise",
}: RevealGroupProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const items = Children.toArray(children);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (reduced) {
      for (const el of els) el.setAttribute("data-in", "");
      return;
    }
    const cleanups = els.map((el) => observeReveal(el));
    return () => {
      for (const cleanup of cleanups) cleanup();
    };
  }, [reduced, children]);

  const rendered = items.map((child, index) => {
    if (!isValidElement(child)) return child;
    const element = child as ReactElement<{ style?: CSSProperties }>;
    const childStyle = element.props.style ?? {};
    const childDelay = staggerDelay(index, stagger, delay);
    return cloneElement(element, {
      "data-reveal": "",
      "data-reveal-type": variant,
      style: {
        ...childStyle,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ["--reveal-delay" as any]: `${childDelay}ms`,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ["--reveal-y" as any]: `${y}px`,
      },
    } as Record<string, unknown>);
  });

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Component ref={ref as any} className={className}>
      {rendered}
    </Component>
  );
}
