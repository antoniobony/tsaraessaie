"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/components/I18nProvider";
import { Select } from "@/components/ui/Select";
import {
  budgetRanges,
  emptyContact,
  limits,
  normalizeContact,
  projectTypes,
  validateContact,
  type ContactErrors,
  type ContactInput,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

type Status = { kind: "idle" } | { kind: "submitting" } | { kind: "success" } | { kind: "error"; message: string };

const fieldBase =
  "block w-full rounded-2xl border bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 transition-colors focus:outline-none focus:ring-4";

export function ContactForm() {
  const { locale, t } = useI18n();
  const uid = useId();
  const [values, setValues] = useState<ContactInput>(emptyContact);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [honeypot, setHoneypot] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const id = (name: string) => `${uid}-${name}`;

  function onChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name as keyof ContactInput]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "submitting") return;

    const data = normalizeContact(values);
    const found = validateContact(data, locale);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: honeypot, locale }),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string; errors?: ContactErrors };
      if (!res.ok) {
        if (body.errors) setErrors(body.errors);
        setStatus({
          kind: "error",
          message: body.error ?? t.form.genericError,
        });
        return;
      }
      setStatus({ kind: "success" });
      setValues(emptyContact);
    } catch {
      setStatus({
        kind: "error",
        message: t.form.networkError,
      });
    }
  }

  const describedBy = (name: keyof ContactInput, extra?: string) =>
    [errors[name] ? id(`${name}-error`) : null, extra].filter(Boolean).join(" ") || undefined;

  const fieldClass = (name: keyof ContactInput, withMargin = true) =>
    cn(
      fieldBase,
      withMargin && "mt-2",
      errors[name]
        ? "border-red-600 focus:border-red-600 focus:ring-red-600/15"
        : "border-petrol-700/15 focus:border-sea-600 focus:ring-turquoise-500/20",
    );

  /** Liste déroulante personnalisée, aux couleurs du site. */
  const renderSelect = (
    name: "projectType" | "budget",
    options: readonly string[],
    labels: Record<string, string>,
    placeholder: string,
    { clearLabel }: { clearLabel?: string } = {},
  ) => (
    <Select
      id={id(name)}
      name={name}
      labelId={id(`${name}-label`)}
      value={values[name]}
      options={options}
      labels={labels}
      placeholder={placeholder}
      clearLabel={clearLabel}
      invalid={!!errors[name]}
      describedBy={describedBy(name)}
      onChange={(value) => {
        setValues((v) => ({ ...v, [name]: value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
      }}
    />
  );

  const renderError = (name: keyof ContactInput) =>
    errors[name] ? (
      <p id={id(`${name}-error`)} className="mt-2 flex items-start gap-1.5 text-sm font-semibold text-red-700">
        <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
        {errors[name]}
      </p>
    ) : null;

  if (status.kind === "success") {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-start rounded-3xl bg-cream p-8 ring-1 ring-petrol-900/8 sm:p-10"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-turquoise-50 text-sea-600">
          <CircleCheck aria-hidden="true" className="h-7 w-7" />
        </span>
        <h3 className="mt-6 text-2xl font-extrabold text-petrol-700">{t.form.successTitle}</h3>
        <p className="mt-3 max-w-md leading-relaxed text-muted">
          {t.form.successText}
        </p>
        <Button variant="secondary" className="mt-8" onClick={() => setStatus({ kind: "idle" })}>
          {t.form.another}
        </Button>
      </motion.div>
    );
  }

  const submitting = status.kind === "submitting";

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-busy={submitting}
      className="relative rounded-3xl bg-cream p-6 ring-1 ring-petrol-900/8 sm:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className="font-bold text-petrol-700">
            {t.form.name} <span aria-hidden="true" className="text-sea-600">*</span>
          </label>
          <input
            id={id("name")}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={limits.name}
            value={values.name}
            onChange={onChange}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            className={fieldClass("name")}
          />
          {renderError("name")}
        </div>

        <div>
          <label htmlFor={id("email")} className="font-bold text-petrol-700">
            {t.form.email} <span aria-hidden="true" className="text-sea-600">*</span>
          </label>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={limits.email}
            value={values.email}
            onChange={onChange}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            className={fieldClass("email")}
          />
          {renderError("email")}
        </div>

        <div>
          <label htmlFor={id("company")} className="font-bold text-petrol-700">
            {t.form.company} <span className="font-semibold text-muted">{t.form.optional}</span>
          </label>
          <input
            id={id("company")}
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={limits.company}
            value={values.company}
            onChange={onChange}
            aria-invalid={!!errors.company}
            aria-describedby={describedBy("company")}
            className={fieldClass("company")+" h-14.25"}
          />
          {renderError("company")}
        </div>

        <div>
          <label id={id("projectType-label")} htmlFor={id("projectType")} className="cursor-pointer font-bold text-petrol-700">
            {t.form.projectType} <span aria-hidden="true" className="text-sea-600">*</span>
          </label>
          {renderSelect("projectType", projectTypes, t.form.projectTypes, t.form.projectTypePlaceholder)}
          {renderError("projectType")}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={id("message")} className="font-bold text-petrol-700">
            {t.form.message} <span aria-hidden="true" className="text-sea-600">*</span>
          </label>
          <textarea
            id={id("message")}
            name="message"
            required
            rows={6}
            maxLength={limits.messageMax}
            value={values.message}
            onChange={onChange}
            placeholder={t.form.messagePlaceholder}
            aria-invalid={!!errors.message}
            aria-describedby={describedBy("message", id("message-hint"))}
            className={cn(fieldClass("message"), "resize-y")}
          />
          <p id={id("message-hint")} className="mt-2 text-right text-xs font-semibold text-muted">
            {values.message.length} / {limits.messageMax}
          </p>
          {renderError("message")}
        </div>

        {/* Champ piège anti-spam, invisible pour les visiteurs */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={id("website")}>{t.form.honeypot}</label>
          <input
            id={id("website")}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>
      </div>

      <AnimatePresence>
        {status.kind === "error" ? (
          <motion.div
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <p className="mt-6 flex items-start gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
              <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
              {status.message}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          <span aria-hidden="true">* </span>{t.form.required}
        </p>
        <Button type="submit" variant="accent" size="lg" disabled={submitting} className="shrink-0">
          {submitting ? (
            <>
              <LoaderCircle aria-hidden="true" className="h-5 w-5 animate-spin" />
              {t.form.sending}
            </>
          ) : (
            <>
              {t.form.submit}
              <Send aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
