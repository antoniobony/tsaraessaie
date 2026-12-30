/**
 * Informations centrales de l'agence.
 *
 * Les coordonnées et réseaux sociaux sont volontairement laissés vides (null) :
 * renseignez-les ici dès qu'ils sont disponibles. Tout élément null est
 * automatiquement masqué sur le site — aucune donnée n'est inventée.
 */

export type SocialLink = {
  label: string;
  href: string | null;
};

export const siteConfig = {
  name: "Tsarahonenana",
  // Slogan, description, etc. : lib/i18n/dictionaries.ts (meta), en français et en anglais.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  logo: {
    light: "/images/logo-tsarahonenana.svg",
    dark: "/images/logo-tsarahonenana-dark.svg",
    symbol: "/images/symbole-tsarahonenana.svg",
    /** Rapport largeur / hauteur du logo horizontal exporté. */
    ratio: 453.1 / 98,
  },
  contact: {
    email: null as string | null, // ex. "contact@votre-domaine.mg"
    phone: null as string | null, // ex. "+261 00 00 000 00"
    address: null as string | null, // ex. "Antananarivo, Madagascar"
  },
  social: [
    { label: "LinkedIn", href: null },
    { label: "Facebook", href: null },
    { label: "GitHub", href: null },
  ] as SocialLink[],
} as const;

/** Liens de navigation : les libellés sont traduits dans lib/i18n/dictionaries.ts (nav.links). */
export const navLinks = [
  { id: "accueil", href: "/#accueil" },
  { id: "services", href: "/#services" },
  { id: "produits", href: "/#produits" },
  { id: "a-propos", href: "/#a-propos" },
  { id: "contact", href: "/#contact" },
] as const;
