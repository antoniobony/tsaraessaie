import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getDictionary } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.notFound.metaTitle };
}

export default async function NotFound() {
  const { t } = await getDictionary();
  return (
    <section className="flex min-h-[80vh] items-center pt-28 pb-20">
      <Container className="text-center">
        <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-sea-600">{t.notFound.eyebrow}</p>
        <h1 className="mt-4 text-balance text-4xl font-extrabold text-petrol-700 sm:text-5xl">{t.notFound.title}</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-muted">{t.notFound.text}</p>
        <ButtonLink href="/" variant="primary" size="lg" className="mt-10">
          <ArrowLeft aria-hidden="true" className="h-5 w-5" />
          {t.notFound.back}
        </ButtonLink>
      </Container>
    </section>
  );
}
