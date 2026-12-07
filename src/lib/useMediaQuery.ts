"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/**
 * SSR-safe media query hook backed by useSyncExternalStore to satisfy React 19
 * lint rules and prevent hydration mismatches.
 */
export function useMediaQuery(query: string, serverDefault = false): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => {};
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    () => (typeof window === "undefined" ? serverDefault : window.matchMedia(query).matches),
    () => serverDefault
  );
}

/**
 * SSR-safe OS platform check: renders "⌘K" during SSR and updates cleanly on
 * non-Apple clients without triggering synchronous effect state updates.
 */
export function useIsApplePlatform(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => {
      if (typeof navigator === "undefined") return true;
      return /Mac|iPhone|iPad|iPod/i.test(
        navigator.platform || navigator.userAgent
      );
    },
    () => true
  );
}
