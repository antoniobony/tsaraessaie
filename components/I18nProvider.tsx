"use client";

import { createContext, useContext, type ReactNode } from "react";
import { dictionaries, type Dictionary, type Locale } from "@/lib/i18n/dictionaries";

type I18n = { locale: Locale; t: Dictionary };

const I18nContext = createContext<I18n>({ locale: "fr", t: dictionaries.fr });

/** Transmet la langue choisie aux composants clients (les composants serveur utilisent getDictionary). */
export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <I18nContext.Provider value={{ locale, t: dictionaries[locale] }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
