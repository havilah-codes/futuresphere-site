"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef } from "react";
import { observeReveal } from "@/lib/scroll";
import { usePointerSpotlight } from "@/lib/usePointerSpotlight";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * `<article>` with scroll reveal + cursor spotlight.
 * `[data-reveal]` + `data-in` (once); `--mx`/`--my`; `.spotlight`.
 * Content visible without JS.
 */
export function SpotlightCard({
  children,
  className,
  style,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  // pointer spotlight on the same node
  usePointerSpotlight(ref);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.setAttribute("data-in", "");
      return;
    }
    return observeReveal(el);
  }, [reduced]);

  const cls = ["spotlight", className].filter(Boolean).join(" ");
  const mergedStyle: CSSProperties = { ...style };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (mergedStyle as any)["--reveal-delay"] = `${delay}ms`;

  return (
    <article ref={ref} className={cls} style={mergedStyle} data-reveal="" data-reveal-type="rise">
      {children}
    </article>
  );
}
