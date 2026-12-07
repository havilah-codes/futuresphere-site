"use client";

import { useState } from "react";
import {
  bookingSlots,
  bookingStatusDefault,
  bookingStatusHeld,
  type BookingSlot,
} from "@/lib/content";
import styles from "./BookingSlots.module.css";

interface BookingSlotsProps {
  slots?: BookingSlot[];
}

/**
 * Office-spaces booking slots. DEMO INTERACTION ONLY — no backend.
 * Selected slot turns lime + `aria-pressed`, quick `scale(.96 → 1)` pop,
 * lime fill fades in; status text cross-fades. Disabled slots unavailable.
 */
export function BookingSlots({ slots = bookingSlots }: BookingSlotsProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const status = selected ? bookingStatusHeld(selected) : bookingStatusDefault;

  return (
    <div>
      <div className={styles.slots}>
        {slots.map((slot) => (
          <button
            key={slot.time}
            type="button"
            disabled={slot.disabled}
            aria-pressed={selected === slot.time}
            onClick={() => setSelected((current) => (current === slot.time ? null : slot.time))}
          >
            {slot.time}
          </button>
        ))}
      </div>
      <p className={styles.status} role="status">
        <span key={status} className={styles.statusInner}>
          {status}
        </span>
      </p>
    </div>
  );
}
