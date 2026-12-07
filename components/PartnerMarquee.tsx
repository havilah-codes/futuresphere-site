"use client";

import Image from "next/image";
import { useRef } from "react";
import { partners, partnersAriaLabel, partnersLabel, type Partner } from "@/lib/content";
import { usePauseWhenOffscreen } from "@/lib/usePauseWhenOffscreen";
import styles from "./PartnerMarquee.module.css";

/** How many times the partner list repeats inside one marquee half. */
const REPEATS = 3;

function repeatList(items: Partner[], times: number): Partner[] {
  const out: Partner[] = [];
  for (let i = 0; i < times; i++) out.push(...items);
  return out;
}

/**
 * “Working with” strip inside the stage.
 *
 * Horizontal marquee scrolling right→left, translateX(0 → -50%) over ~42s,
 * linear, infinite. One half is wider than the container; the duplicate half
 * is `aria-hidden`. Fades in on the right / out on the left (where the waves
 * are). Pauses on hover. Under reduced motion the animation stops and items
 * wrap. Pure CSS — no client JS.
 */
export function PartnerMarquee() {
  const half = repeatList(partners, REPEATS);
  const marqueeRef = useRef<HTMLDivElement>(null);
  // pause `.mq` when offscreen
  usePauseWhenOffscreen(marqueeRef);

  const renderItem = (partner: Partner, key: string, hidden: boolean) => (
    <li key={key} aria-hidden={hidden || undefined}>
      {partner.logo ? (
        <Image
          src={partner.logo}
          alt={partner.name}
          width={120}
          height={40}
          className={styles.logo}
          sizes="120px"
          unoptimized
        />
      ) : (
        // fall back to a text wordmark until `partner.logo` (SVG) exists
        partner.name
      )}
    </li>
  );

  return (
    <div className={styles.logos}>
      <div className="w">
        <span className={styles.label}>{partnersLabel}</span>
        <div className={styles.mqw} aria-label={partnersAriaLabel} ref={marqueeRef}>
          <ul className={styles.mq}>
            {half.map((p, i) => renderItem(p, `a-${p.name}-${i}`, false))}
            {half.map((p, i) => renderItem(p, `b-${p.name}-${i}`, true))}
          </ul>
        </div>
      </div>
    </div>
  );
}
