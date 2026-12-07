"use client";

import { useEffect, useState } from "react";
import { onScrollFrame } from "./scroll";

/** 0..1 document scroll progress. Shares the global scroll listener. */
export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => onScrollFrame((frame) => setProgress(frame.progress)), []);

  return progress;
}
