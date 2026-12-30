"use client";

import { useEffect } from "react";

/**
 * Défilement fiable vers les sections de la page (liens « /#services », « #contact »…).
 *
 * Le routeur de Next.js ignore un clic sur un lien dont l'ancre est déjà dans l'URL :
 * après avoir défilé, recliquer sur « À propos » ne faisait plus rien. Ce gestionnaire
 * intercepte ces clics (phase de capture, avant Next.js) et fait défiler la page
 * vers la section à chaque fois, en respectant « réduire les animations ».
 */
export function HashLinkHandler() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target && anchor.target !== "_self") return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;

      const id = decodeURIComponent(url.hash.slice(1));
      const section = document.getElementById(id);
      if (!section) return;

      event.preventDefault();

      if (window.location.hash === url.hash) {
        window.history.replaceState(window.history.state, "", url.hash);
      } else {
        window.history.pushState(window.history.state, "", url.hash);
      }

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // On attend une image : le menu mobile a le temps de se fermer et de débloquer le défilement.
      requestAnimationFrame(() => {
        section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        // Accessibilité : le focus clavier suit la section atteinte.
        if (!section.hasAttribute("tabindex")) section.setAttribute("tabindex", "-1");
        section.focus({ preventScroll: true });
      });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
