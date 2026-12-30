import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";
import { getDictionary } from "@/lib/i18n/server";
import { ContactForm } from "./ContactForm";


export async function Contact() {
  const { t } = await getDictionary();
  const { email, phone } = siteConfig.contact;
  const rows = [
    ...(email ? [{ label: t.contact.email, value: email, href: `mailto:${email}`, icon: Mail }] : []),
    ...(phone ? [{ label: t.contact.phone, value: phone, href: `tel:${phone.replace(/\s/g, "")}`, icon: Phone }] : []),
  ];

  return (
    <section id="contact" data-nav="light" data-accent="turquoise" aria-labelledby="contact-title" className="relative overflow-hidden bg-white py-24 lg:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[30rem] w-[30rem] rounded-full bg-turquoise-200/30 blur-[120px]" />
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading index="06" eyebrow={t.contact.eyebrow} id="contact-title" title={t.contact.title}>
            <p>{t.contact.intro}</p>
          </SectionHeading>

          <Reveal delay={0.15}>
            <ul className="mt-10 divide-y divide-petrol-900/10 border-y border-petrol-900/10">
              {rows.map((r) => (
                <li key={r.label}>
                  <a href={r.href} className="group flex items-center gap-4 py-4">
                    <span className="w-24 shrink-0 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">{r.label}</span>
                    <span className="flex-1 font-semibold text-petrol-900">{r.value}</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-petrol-900" />
                  </a>
                </li>
              ))}
              {t.contact.steps.map((s) => (
                <li key={s.label} className="flex items-baseline gap-4 py-4">
                  <span className="w-24 shrink-0 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-apricot-400">{s.label}</span>
                  <span className="flex-1 leading-relaxed text-petrol-900">{s.text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </Container>
    </section>
  );
}
