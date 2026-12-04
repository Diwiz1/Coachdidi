"use client";

import { useSyncExternalStore } from "react";

const STEP = 30_000;

function subscribe(cb: () => void) {
  const id = setInterval(cb, STEP);
  return () => clearInterval(id);
}

// Rounded to 30s so the snapshot is stable between ticks.
const getSnapshot = () => Math.floor(Date.now() / STEP) * STEP;
const getServerSnapshot = () => null;

/**
 * The current time, available only in the browser (null during prerender),
 * refreshed every 30 seconds. Keeps clock reads out of static rendering.
 */
export function useNow(): Date | null {
  const ms = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return ms == null ? null : new Date(ms);
}
