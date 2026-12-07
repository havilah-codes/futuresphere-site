"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { navCta, navLinks, programLinks, programsNavLabel, site } from "@/lib/content";
import { onScrollFrame } from "@/lib/scroll";
import { useScrollProgress } from "@/lib/useScrollProgress";
import { Button } from "./Button";
import styles from "./Nav.module.css";

const PROGRAM_SECTION_IDS = ["training", "incubation", "msme", "spaces"];
const SECTION_IDS = [
  "paths",
  ...PROGRAM_SECTION_IDS,
  "latest",
  "inside",
  "stories",
  "contact",
];

/**
 * Sticky glass nav + motion.
 * - `data-scrolled` after 8px scroll (border + background strengthen, 240ms)
 * - 2px lime scroll-progress line (`transform: scaleX`, `transform-origin` left)
 * - Programs dropdown: opacity + 4px + scale(.98→1), transform-origin top left,
 *   160ms; close on outside click + Escape; reverse animation; closes on links
 * - mobile menu slides down + fades in; reverse; Escape; closes on links
 * - `aria-current="location"` + sliding lime underline (transform; moves
 *   between links) tracking the current section (shared scroll listener)
 * - intro: nav fades down from -8px over 500ms
 */
export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentSection, setCurrentSection] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const nlRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);
  const progress = useScrollProgress();

  /* scroll-derived state via the shared listener */
  useEffect(
    () =>
      onScrollFrame(({ scrollY }) => {
        setScrolled(scrollY > 8); // after 8px

        // current section (reads batched in rAF; only writes when changed)
        let current: string | null = null;
        for (const id of SECTION_IDS) {
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) current = id;
        }
        setCurrentSection((prev) => (prev === current ? prev : current));
      }),
    [],
  );

  /* position sliding underline under the active `.nl` link */
  useEffect(() => {
    const list = nlRef.current;
    const underline = underlineRef.current;
    if (!list || !underline) return;

    const active = list.querySelector<HTMLElement>("[aria-current='location']");
    if (!active) {
      underline.style.opacity = "0";
      return;
    }
    const listRect = list.getBoundingClientRect(); // reads
    const rect = active.getBoundingClientRect();
    const x = rect.left - listRect.left;
    const w = rect.width;
    underline.style.transform = `translateX(${x.toFixed(2)}px) scaleX(${w.toFixed(2)})`; // writes
    underline.style.opacity = "1";
  }, [currentSection, menuOpen, programsOpen]);

  /* re-measure underline on resize */
  useEffect(() => {
    const onResize = () => setCurrentSection((c) => c); // re-trigger measure
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  /* Programs dropdown: close on outside click + Escape */
  useEffect(() => {
    if (!programsOpen) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) {
        setProgramsOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setProgramsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [programsOpen]);

  /* mobile menu: close on Escape */
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function closeMenus() {
    setMenuOpen(false);
    setProgramsOpen(false);
  }

  const inPrograms = currentSection ? PROGRAM_SECTION_IDS.includes(currentSection) : false;
  const linkCurrent = (id: string) => (currentSection === id ? "location" : undefined);

  return (
    <nav
      className={[styles.nav, menuOpen ? styles.open : ""].filter(Boolean).join(" ")}
      data-scrolled={scrolled || undefined}
      data-motion-nav=""
    >
      {/* intro */}
      <div className={`w ${styles.inner}`}>
        <a className={styles.logo} href="#top" onClick={closeMenus} aria-label={site.wordmark}>
          <Image
            src="/future-sphere-logo-DILhcUoV.webp"
            alt={site.wordmark}
            width={211}
            height={82}
            className={styles.logoImg}
            priority
          />
        </a>

        <div className={styles.nl} id="nav-links" ref={nlRef}>
          <div className={styles.dd} ref={dropdownRef}>
            <button
              ref={triggerRef}
              type="button"
              aria-expanded={programsOpen}
              aria-haspopup="true"
              aria-current={inPrograms ? "location" : undefined}
              onClick={() => setProgramsOpen((open) => !open)}
            >
              {programsNavLabel}
            </button>
            <div className={styles.dm} data-open={programsOpen}>
              {programLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={closeMenus}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenus}
                aria-current={linkCurrent(id)}
              >
                {link.label}
              </a>
            );
          })}
          <span className={styles.underline} ref={underlineRef} aria-hidden="true" />
        </div>

        <Button href={navCta.href} onClick={closeMenus} style={{ height: 40 }} className={styles.navCta}>
          {navCta.label}
        </Button>

        <button
          type="button"
          className={styles.burger}
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          Menu
        </button>
      </div>

      {/* scroll progress */}
      <span
        className={styles.progress}
        aria-hidden="true"
        style={{ transform: `scaleX(${progress.toFixed(4)})` }}
      />
    </nav>
  );
}
