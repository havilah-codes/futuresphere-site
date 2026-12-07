"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { registerScrollParallax } from "@/lib/scroll";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Reveal } from "./Reveal";

export interface PhotoSlotPhoto {
  src: string;
  alt: string;
}

/**
 * Photo slot (`.ph`): `clip-path` wipe from the bottom on reveal + inner
 * `.phInner` slow scroll parallax ±16px; optional `.phImg` zoom 1.04→1.
 * Real `next/image`, `fill`, `sizes`, `objectFit: cover`. Space reserved.
 */
export function PhotoSlot({
  photo,
  className,
  delay = 0,
  sizes = "(max-width: 900px) 100vw, 45vw",
  parallaxMax = 16,
  zoom = false,
  placeholderClassName,
}: {
  photo?: PhotoSlotPhoto | null;
  className?: string;
  delay?: number;
  sizes?: string;
  parallaxMax?: number;
  zoom?: boolean;
  placeholderClassName?: string;
}) {
  const innerRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = innerRef.current;
    if (!el) return;
    return registerScrollParallax(el, { varName: "--ph-parallax", max: parallaxMax });
  }, [parallaxMax, reduced]);

  const cls = [className, placeholderClassName].filter(Boolean).join(" ");

  return (
    <Reveal
      as="div"
      className={cls}
      variant={zoom ? "wipe-zoom" : "wipe"}
      delay={delay}
    >
      {photo ? (
        <span className="phInner" ref={innerRef}>
          <Image src={photo.src} alt={photo.alt} fill sizes={sizes} style={{ objectFit: "cover" }} className="phImg" />
        </span>
      ) : null}
    </Reveal>
  );
}
