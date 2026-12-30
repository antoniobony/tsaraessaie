/**
 * Schéma et validation du formulaire de contact,
 * partagés entre le client (retour immédiat) et le serveur (sécurité).
 * Les valeurs envoyées sont des clés stables ; leurs libellés (FR/EN) sont dans lib/i18n/dictionaries.ts.
 */
import { dictionaries, type BudgetRange, type Locale, type ProjectType } from "@/lib/i18n/dictionaries";

export const projectTypes: readonly ProjectType[] = ["site", "app", "api", "ia", "design", "maintenance", "autre"];
export const budgetRanges: readonly BudgetRange[] = ["lt5", "5-15", "15-40", "gt40", "unknown"];

export type ContactInput = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const emptyContact: ContactInput = {
  name: "",
  email: "",
  company: "",
  projectType: "",
  budget: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const limits = {
  name: 100,
  email: 160,
  company: 120,
  messageMin: 20,
  messageMax: 4000,
};

/** Nettoie une valeur inconnue (venant du réseau) en chaîne. */
function str(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function normalizeContact(raw: unknown): ContactInput {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    name: str(r.name),
    email: str(r.email).toLowerCase(),
    company: str(r.company),
    projectType: str(r.projectType),
    budget: str(r.budget),
    message: str(r.message),
  };
}

export function validateContact(input: ContactInput, locale: Locale = "fr"): ContactErrors {
  const e = dictionaries[locale].form.errors;
  const errors: ContactErrors = {};

  if (input.name.length < 2) errors.name = e.nameShort;
  else if (input.name.length > limits.name) errors.name = e.nameLong(limits.name);

  if (!input.email) errors.email = e.emailMissing;
  else if (!EMAIL_RE.test(input.email) || input.email.length > limits.email) errors.email = e.emailInvalid;

  if (input.company.length > limits.company) errors.company = e.companyLong(limits.company);

  if (!(projectTypes as readonly string[]).includes(input.projectType)) errors.projectType = e.projectType;

  if (input.budget && !(budgetRanges as readonly string[]).includes(input.budget)) errors.budget = e.budget;

  if (input.message.length < limits.messageMin) errors.message = e.messageShort(limits.messageMin);
  else if (input.message.length > limits.messageMax) errors.message = e.messageLong(limits.messageMax);

  return errors;
}
