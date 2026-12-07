"use client";

import { useEffect, useRef } from "react";
import { clamp } from "@/lib/motion";
import { onScrollFrame } from "@/lib/scroll";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface ScrollStatementProps {
  /** First, full-ink clause. */
  strong: string;
  /** Second, muted clause. */
  muted: string;
  className?: string;
}

/**
 * Scroll-linked two-tone statement. Every word scrolls from muted to its final
 * ink/muted tone as you read; full text stays in the DOM (words are spans, no
 * duplicated text). Under reduced motion the sentence renders fully lit.
 */
export function ScrollStatement({ strong, muted, className }: ScrollStatementProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    if (reduced) {
      for (const word of root.querySelectorAll<HTMLElement>("[data-word]")) word.style.setProperty("--lit", "1");
      return;
    }

    return onScrollFrame(({ viewportHeight }) => {
      const words = Array.from(root.querySelectorAll<HTMLElement>("[data-word]"));
      // reads (batched) → writes
      const reads = words.map((word) => ({ word, rect: word.getBoundingClientRect() }));
      for (const { word, rect } of reads) {
        const progress = clamp((viewportHeight * 0.8 - rect.top) / (viewportHeight * 0.4 + rect.height), 0, 1);
        word.style.setProperty("--lit", progress.toFixed(3)); // writes
      }
    });
  }, [reduced]);

  const renderWords = (text: string, mutedWord: boolean, keyPrefix: string) => {
    const words = text.split(/\s+/).filter(Boolean);
    const nodes: React.ReactNode[] = [];
    words.forEach((word, i) => {
      nodes.push(
        <span
          key={`${keyPrefix}-${i}`}
          className="word"
          data-word=""
          data-tone={mutedWord ? "muted" : "ink"}
          style={{ "--lit": 1 } as React.CSSProperties & Record<string, unknown>}
        >
          {word}
        </span>,
      );
      if (i < words.length - 1) nodes.push(" ");
    });
    return nodes;
  };

  return (
    <p className={className} ref={ref}>
      {renderWords(strong, false, "a")} {renderWords(muted, true, "b")}
    </p>
  );
}
