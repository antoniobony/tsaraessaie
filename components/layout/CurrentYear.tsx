"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Année courante, calculée chez le visiteur (la page est générée statiquement). */
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => new Date().getFullYear(),
  );
  return <span suppressHydrationWarning>{year}</span>;
}
