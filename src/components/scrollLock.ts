"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

/**
 * Freezes page scrolling while a pop-up (photo viewer, video, form dialog) is open.
 * The site scrolls with Lenis, which ignores `overflow: hidden` on <body>, so the lock also pauses
 * Lenis. Locks are counted, so a pop-up opened over another one does not unlock the page early.
 */
let lenis: Lenis | null = null;
let locks = 0;

/** Called by SmoothScroll with its Lenis instance (or null when it is destroyed). */
export function registerLenis(instance: Lenis | null) {
  lenis = instance;
  if (instance && locks > 0) instance.stop();
}

function lock() {
  if (locks++ === 0) {
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
  }
}

function unlock() {
  if (locks > 0 && --locks === 0) {
    lenis?.start();
    document.documentElement.style.overflow = "";
  }
}

/** Keep the page from scrolling while `active` is true. */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    lock();
    return unlock;
  }, [active]);
}
