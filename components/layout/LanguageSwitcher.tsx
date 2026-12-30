"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useI18n } from "@/components/I18nProvider";
import type { Locale } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";

/** Drapeaux dessinés en SVG (les émojis drapeaux ne s'affichent pas sous Windows). */
function FlagFR({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 3 2" className={className} aria-hidden="true">
      <rect width="1" height="2" fill="#002654" />
      <rect x="1" width="1" height="2" fill="#FFFFFF" />
      <rect x="2" width="1" height="2" fill="#CE1126" />
    </svg>
  );
}

function FlagGB({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 30" className={className} aria-hidden="true">
      <clipPath id="flag-gb-s">
        <path d="M0,0 v30 h60 v-30 z" />
      </clipPath>
      <clipPath id="flag-gb-t">
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <g clipPath="url(#flag-gb-s)">
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#flag-gb-t)" stroke="#C8102E" strokeWidth="4" />
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

const flags: Record<Locale, typeof FlagFR> = { fr: FlagFR, en: FlagGB };

/** Mémorise la langue choisie pendant un an (lue côté serveur par lib/i18n/server.ts). */
function saveLocale(value: Locale) {
  document.cookie = `lang=${value}; path=/; max-age=31536000; samesite=lax`;
}

/**
 * Bouton FR / EN : enregistre le choix dans un cookie (1 an) puis recharge les données de la page,
 * sans rechargement complet ni réanimation de l'intro.
 */
export function LanguageSwitcher({ dark }: { dark: boolean }) {
  const { locale, t } = useI18n();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const next: Locale = locale === "fr" ? "en" : "fr";

  const choose = (value: Locale) => {
    if (value === locale || pending) return;
    saveLocale(value);
    startTransition(() => router.refresh());
  };

  return (
    <div
      role="group"
      aria-label={t.nav.language.label}
      aria-busy={pending}
      className={cn(
        "relative inline-flex w-fit items-center rounded-full p-1 transition-colors duration-500",
        dark ? "bg-white/10" : "bg-petrol-950/[0.06]",
        pending && "opacity-70",
      )}
    >
      {(["fr", "en"] as const).map((value) => {
        const Flag = flags[value];
        const active = value === locale;
        return (
          <button
            key={value}
            type="button"
            lang={value}
            onClick={() => choose(value)}
            aria-pressed={active}
            title={value === next ? t.nav.language.switchTo : undefined}
            className={cn(
              "relative flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-[0.78rem] font-bold transition-colors duration-300",
              active
                ? "bg-white text-petrol-950 shadow-sm"
                : dark
                  ? "text-white/80 hover:text-white"
                  : "text-petrol-950/60 hover:text-petrol-950",
            )}
          >
            <Flag className="h-3.5 w-5 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/10" />
            <span>{value.toUpperCase()}</span>
            <span className="sr-only">— {value === "fr" ? "Français" : "English"}</span>
          </button>
        );
      })}
    </div>
  );
}
