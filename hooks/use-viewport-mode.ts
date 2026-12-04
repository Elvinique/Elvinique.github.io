"use client";

import { useSyncExternalStore } from "react";

export type ViewportMode = "mobile" | "tablet" | "desktop";

export type ViewportSnapshot = {
  mode: ViewportMode;
  isTouch: boolean;
  isScrolled: boolean;
};

const SERVER_SNAPSHOT: ViewportSnapshot = {
  mode: "desktop",
  isTouch: false,
  isScrolled: false,
};

let cachedSnapshot: ViewportSnapshot = SERVER_SNAPSHOT;

function readViewportSnapshot(): ViewportSnapshot {
  if (typeof window === "undefined") {
    return SERVER_SNAPSHOT;
  }

  const width = window.innerWidth;
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const isScrolled = window.scrollY > 24;

  let mode: ViewportMode = "desktop";
  if (width < 640) {
    mode = "mobile";
  } else if (width < 1024 || (isCoarsePointer && width <= 1180)) {
    mode = "tablet";
  }

  if (
    cachedSnapshot.mode === mode &&
    cachedSnapshot.isTouch === isCoarsePointer &&
    cachedSnapshot.isScrolled === isScrolled
  ) {
    return cachedSnapshot;
  }

  cachedSnapshot = {
    mode,
    isTouch: isCoarsePointer,
    isScrolled,
  };

  return cachedSnapshot;
}

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const mobileQuery = window.matchMedia("(max-width: 639px)");
  const tabletQuery = window.matchMedia("(min-width: 640px) and (max-width: 1023px)");
  const pointerQuery = window.matchMedia("(pointer: coarse)");

  const handleUpdate = () => callback();

  window.addEventListener("resize", handleUpdate, { passive: true });
  window.addEventListener("scroll", handleUpdate, { passive: true });
  mobileQuery.addEventListener("change", handleUpdate);
  tabletQuery.addEventListener("change", handleUpdate);
  pointerQuery.addEventListener("change", handleUpdate);

  return () => {
    window.removeEventListener("resize", handleUpdate);
    window.removeEventListener("scroll", handleUpdate);
    mobileQuery.removeEventListener("change", handleUpdate);
    tabletQuery.removeEventListener("change", handleUpdate);
    pointerQuery.removeEventListener("change", handleUpdate);
  };
}

function getServerSnapshot(): ViewportSnapshot {
  return SERVER_SNAPSHOT;
}

/**
 * Intelligently detects mobile, tablet, and desktop viewport classes
 * along with pointer capability and scroll state without SSR hydration drift.
 */
export function useViewportMode(): ViewportSnapshot {
  return useSyncExternalStore(subscribe, readViewportSnapshot, getServerSnapshot);
}
