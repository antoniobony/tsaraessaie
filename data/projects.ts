/**
 * Projets affichés dans la section « Projets ».
 *
 * Les entrées actuelles sont des CONCEPTS DE DÉMONSTRATION (status: "demo") :
 * ils illustrent le savoir-faire de l'agence et ne correspondent à aucun client.
 * Titres, résumés et étiquettes (FR/EN) : lib/i18n/dictionaries.ts → projects.items[slug].
 * Pour ajouter une vraie réalisation : une entrée ici avec status: "realise"
 * (et éventuellement `image`), plus ses textes dans les deux langues du dictionnaire.
 */
import type { ProjectCategory } from "@/lib/i18n/dictionaries";

export type { ProjectCategory };
export const projectCategories: readonly ProjectCategory[] = ["web", "metier", "ia"];

export type ProjectVisualKind = "booking" | "dashboard" | "assistant" | "kanban" | "catalog" | "workflow";

export type Project = {
  slug: string;
  category: ProjectCategory;
  status: "demo" | "realise";
  /** Visuel d'illustration généré en code (utilisé si aucune image n'est fournie). */
  visual: ProjectVisualKind;
  /** Capture d'écran réelle, ex. "/images/projets/mon-projet.png" (1200×800 conseillé). */
  image?: string;
  /** Lien vers le projet en ligne ou l'étude de cas, s'il existe. */
  href?: string;
};

export const projects: Project[] = [
  { slug: "portail-reservation", category: "web", status: "demo", visual: "booking" },
  { slug: "tableau-de-bord-stocks", category: "metier", status: "demo", visual: "dashboard" },
  { slug: "assistant-demandes", category: "ia", status: "demo", visual: "assistant" },
  { slug: "suivi-interventions", category: "metier", status: "demo", visual: "kanban" },
  { slug: "catalogue-multilingue", category: "web", status: "demo", visual: "catalog" },
  { slug: "synchronisation-factures", category: "ia", status: "demo", visual: "workflow" },
];
