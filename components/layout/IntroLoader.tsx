"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/components/I18nProvider";
import { markIntroDone } from "@/lib/intro";

/**
 * Écran de chargement simple :
 *  - le logo s'assemble (animation CSS, visible dès le premier affichage) ;
 *  - une fine barre avance pendant le chargement, puis se remplit quand la page est prête ;
 *  - l'écran disparaît en fondu.
 * Visites suivantes dans la même session : il s'efface dès que la page est prête, sans attendre l'animation.
 */

const SEEN_KEY = "ts-intro-vu";
const MIN_FIRST_VISIT_MS = 1400; // laisse le temps au logo de s'assembler
const MAX_WAIT_MS = 6000; // on ne bloque jamais le visiteur plus longtemps

type Phase = "loading" | "done" | "gone";

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

function pageReady() {
  const load =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise<void>((r) => window.addEventListener("load", () => r(), { once: true }));
  const fonts = document.fonts?.ready.then(() => undefined, () => undefined) ?? Promise.resolve();
  return Promise.race([Promise.all([load, fonts]), wait(MAX_WAIT_MS)]);
}

export function IntroLoader() {
  const { t } = useI18n();
  const [phase, setPhase] = useState<Phase>("loading");

  useEffect(() => {
    let cancelled = false;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* stockage indisponible */
    }
    const root = document.documentElement;
    root.style.overflow = "hidden";

    // Temps écoulé depuis le premier affichage (le logo s'anime avant même que React démarre).
    const elapsed = () => performance.now() - (performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0);

    (async () => {
      await pageReady();
      if (!seen) await wait(Math.max(0, MIN_FIRST_VISIT_MS - elapsed()));
      if (cancelled) return;
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* ignoré */
      }
      root.style.overflow = "";
      setPhase("done");
      markIntroDone();
      await wait(650); // durée du fondu, puis on retire l'écran
      if (!cancelled) setPhase("gone");
    })();

    return () => {
      cancelled = true;
      root.style.overflow = "";
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <>
      <div
        id="ts-intro"
        className={phase === "done" ? "ts-intro-out" : undefined}
      >
        <div className="flex h-full flex-col items-center justify-center gap-10">
          <svg viewBox="6 1 108 98" aria-hidden="true" className="ts-static-logo h-auto w-[min(40vw,170px)] overflow-visible">
            <g className="ts-fig ts-fig-1" fill="none" strokeWidth="10" strokeLinecap="round">
              <path d="M40.55 39.86A28 28 0 0 1 79.45 39.86" stroke="#F2FAF9" />
              <circle cx="60" cy="14" r="8.5" fill="#F2FAF9" stroke="none" />
            </g>
            <g className="ts-fig ts-fig-2" fill="none" strokeWidth="10" strokeLinecap="round">
              <path d="M87.17 53.23A28 28 0 0 1 67.72 86.92" stroke="#2CCBB9" />
              <circle cx="99.84" cy="83" r="8.5" fill="#2CCBB9" stroke="none" />
            </g>
            <g className="ts-fig ts-fig-3" fill="none" strokeWidth="10" strokeLinecap="round">
              <path d="M52.28 86.92A28 28 0 0 1 32.83 53.23" stroke="#86D9CF" />
              <circle cx="20.16" cy="83" r="8.5" fill="#86D9CF" stroke="none" />
            </g>
            <circle className="ts-core" cx="60" cy="60" r="7" fill="#F6AD68" />
          </svg>

          <div
            role="progressbar"
            aria-label={t.loader.label}
            aria-valuetext={phase === "done" ? t.loader.done : t.loader.busy}
            className="relative h-[3px] w-[min(50vw,200px)] overflow-hidden rounded-full bg-white/10"
          >
            <span className={`ts-bar ${phase === "done" ? "ts-bar-full" : ""}`} />
          </div>
        </div>
      </div>
      <noscript>
        <style>{`#ts-intro{display:none!important}`}</style>
      </noscript>
    </>
  );
}
