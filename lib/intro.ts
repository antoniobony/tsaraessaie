"use client";

import { useSyncExternalStore } from "react";

/** Classe posée sur <html> et événement émis quand l'intro se retire. */
export const INTRO_DONE_CLASS = "ts-intro-done";
export const INTRO_DONE_EVENT = "ts:intro-done";

function subscribe(callback: () => void) {
  window.addEventListener(INTRO_DONE_EVENT, callback);
  return () => window.removeEventListener(INTRO_DONE_EVENT, callback);
}

/** Vrai dès que l'écran d'intro commence à se retirer : les animations d'entrée peuvent démarrer. */
export function useIntroDone(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains(INTRO_DONE_CLASS),
    () => false,
  );
}

export function markIntroDone() {
  document.documentElement.classList.add(INTRO_DONE_CLASS);
  window.dispatchEvent(new Event(INTRO_DONE_EVENT));
}
