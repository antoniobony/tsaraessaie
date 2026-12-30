import "server-only";
import { cookies, headers } from "next/headers";
import { defaultLocale, dictionaries, isLocale, type Locale } from "./dictionaries";

export const LOCALE_COOKIE = "lang";

/**
 * Langue de la visite : le choix fait avec le bouton (cookie « lang »),
 * sinon la langue du navigateur (anglais si elle commence par « en »), sinon le français.
 */
export async function getLocale(): Promise<Locale> {
  const cookieLocale = (await cookies()).get(LOCALE_COOKIE)?.value;
  if (isLocale(cookieLocale)) return cookieLocale;
  const accept = (await headers()).get("accept-language") ?? "";
  const first = accept.split(",")[0]?.trim().toLowerCase() ?? "";
  if (first.startsWith("en")) return "en";
  return defaultLocale;
}

export async function getDictionary() {
  const locale = await getLocale();
  return { locale, t: dictionaries[locale] };
}
