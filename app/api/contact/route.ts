import { NextResponse } from "next/server";
import { normalizeContact, validateContact } from "@/lib/contact";
import { dictionaries, isLocale, type BudgetRange, type ProjectType } from "@/lib/i18n/dictionaries";
import { getLocale } from "@/lib/i18n/server";
import { escapeHtml } from "@/lib/utils";

/**
 * Réception des demandes du formulaire de contact.
 * L'envoi passe par l'API Resend (https://resend.com/docs/api-reference/emails/send-email).
 * Variables d'environnement requises (côté serveur uniquement) :
 *   RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL
 */

export const runtime = "nodejs";

// Limitation simple du débit (par instance serveur) : 5 demandes / 10 min / IP.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_REQUESTS;
}

export async function POST(request: Request) {
  // Langue des messages renvoyés au visiteur : celle de la page (cookie), ou celle envoyée par le formulaire.
  let locale = await getLocale();
  let api = dictionaries[locale].form.api;
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "inconnue";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: api.tooMany },
      { status: 429 },
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: api.invalid }, { status: 400 });
  }

  // Champ piège : un robot l'a rempli, on ignore silencieusement.
  if (raw && typeof raw === "object" && typeof (raw as Record<string, unknown>).website === "string" && (raw as Record<string, string>).website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const requested = (raw as Record<string, unknown> | null)?.locale;
  if (isLocale(requested)) {
    locale = requested;
    api = dictionaries[locale].form.api;
  }

  const data = normalizeContact(raw);
  const errors = validateContact(data, locale);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: api.fix, errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("[contact] Service d'envoi non configuré : RESEND_API_KEY, CONTACT_TO_EMAIL ou CONTACT_FROM_EMAIL manquant.");
    return NextResponse.json(
      {
        error: api.notConfigured,
      },
      { status: 503 },
    );
  }

  // L'e-mail reçu par l'agence est toujours en français, quelle que soit la langue du visiteur.
  const fr = dictionaries.fr.form;
  const rows: Array<[string, string]> = [
    ["Nom", data.name],
    ["E-mail", data.email],
    ["Entreprise", data.company || "—"],
    ["Type de produit", fr.projectTypes[data.projectType as ProjectType] ?? data.projectType],
    ["Budget estimatif", data.budget ? (fr.budgets[data.budget as BudgetRange] ?? data.budget) : "Non précisé"],
    ["Langue du visiteur", locale === "en" ? "Anglais" : "Français"],
  ];
  const html = `
    <h2 style="font-family:sans-serif;color:#0B4F6C">Nouvelle demande de produit</h2>
    <table style="font-family:sans-serif;border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#4A6470">${k}</td><td style="padding:4px 0"><strong>${escapeHtml(v)}</strong></td></tr>`).join("")}
    </table>
    <h3 style="font-family:sans-serif;color:#0B4F6C">Description du besoin</h3>
    <p style="font-family:sans-serif;white-space:pre-wrap">${escapeHtml(data.message)}</p>`;
  const text = `${rows.map(([k, v]) => `${k} : ${v}`).join("\n")}\n\nDescription du besoin :\n${data.message}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        reply_to: data.email,
        subject: `Nouvelle demande : ${fr.projectTypes[data.projectType as ProjectType] ?? data.projectType} — ${data.name}`.slice(0, 180),
        html,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[contact] Échec de l'envoi Resend :", res.status, await res.text().catch(() => ""));
      return NextResponse.json(
        { error: api.failed },
        { status: 502 },
      );
    }
  } catch (err) {
    console.error("[contact] Erreur réseau lors de l'envoi :", err);
    return NextResponse.json(
      { error: api.failed },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
