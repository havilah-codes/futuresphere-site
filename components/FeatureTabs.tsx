"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { observeReveal } from "@/lib/scroll";
import { usePointerSpotlight } from "@/lib/usePointerSpotlight";
import { useReducedMotion } from "@/lib/useReducedMotion";
import styles from "./FeatureTabs.module.css";

export interface FeatureTab {
  id: string;
  /** `.fl` label (also the tab name). */
  label: string;
  /** Panel heading; defaults to `label`. */
  title?: string;
  /** Information shown when this tab is selected. */
  body: string;
  /** Optional short bullets. */
  points?: string[];
}

interface FeatureTabsProps {
  tabs: FeatureTab[];
  /** `.pn` content shown when no feature tab is active (e.g. bar chart, booking slots). */
  initialPanel?: ReactNode;
  /** Which tab is selected on first render. `null` = show `initialPanel`. */
  initialActiveId?: string | null;
  /** Bottom-fade the panel. */
  panelFade?: boolean;
}

/**
 * `.fl` row rendered as interactive tabs controlling the `.pn` panel.
 * Clicking a feature shows information about it. Keyboard accessible
 * (Tab / Enter / Space + Arrow keys / Home / End).
 */
export function FeatureTabs({ tabs, initialPanel, initialActiveId, panelFade = true }: FeatureTabsProps) {
  const idBase = useId();
  const [active, setActive] = useState<string | null>(initialActiveId ?? null);
  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const flRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // pointer spotlight + scroll reveal on `.pn`; `.fl` reveal last
  usePointerSpotlight(panelRef);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    if (reduced) {
      el.setAttribute("data-in", "");
      return;
    }
    return observeReveal(el);
  }, [reduced]);

  useEffect(() => {
    const el = flRef.current;
    if (!el) return;
    if (reduced) {
      el.setAttribute("data-in", "");
      return;
    }
    return observeReveal(el);
  }, [reduced]);

  const activeTab = tabs.find((tab) => tab.id === active);
  const panelCls = [styles.pn, panelFade ? styles.fade : "", "spotlight"].filter(Boolean).join(" ");

  function focusTab(index: number) {
    const count = tabs.length;
    const target = buttonsRef.current[((index % count) + count) % count];
    target?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        focusTab(index + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        focusTab(index - 1);
        break;
      case "Home":
        event.preventDefault();
        focusTab(0);
        break;
      case "End":
        event.preventDefault();
        focusTab(tabs.length - 1);
        break;
      default:
        break;
    }
  }

  return (
    <>
      {/* `.pn` panel + scroll reveal + spotlight; rendered always; content swaps */}
      <div
        ref={panelRef}
        className={panelCls}
        role="tabpanel"
        id={`${idBase}-panel`}
        aria-labelledby={activeTab ? `${idBase}-tab-${activeTab.id}` : `${idBase}-tabs`}
        data-reveal=""
        data-reveal-type="rise"
        style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
      >
        {activeTab ? (
          <>
            <h3 className={styles.title}>{activeTab.title ?? activeTab.label}</h3>
            <p className={styles.body}>{activeTab.body}</p>
            {activeTab.points && activeTab.points.length > 0 ? (
              <ul className={styles.points}>
                {activeTab.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            ) : null}
          </>
        ) : (
          initialPanel
        )}
      </div>

      {/* `.fl` feature row → tabs; reveal last */}
      <div
        ref={flRef}
        className={styles.fl}
        role="tablist"
        id={`${idBase}-tabs`}
        aria-label="Features"
        data-reveal=""
        data-reveal-type="fade"
        style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`${idBase}-tab-${tab.id}`}
            ref={(el) => {
              buttonsRef.current[index] = el;
            }}
            aria-selected={active === tab.id}
            aria-controls={`${idBase}-panel`}
            className={active === tab.id ? styles.active : undefined}
            onClick={() => setActive(tab.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </>
  );
}
