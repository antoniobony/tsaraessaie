import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Highlight } from "@/components/ui/TextEffects";
import { services } from "@/data/services";
import { getDictionary } from "@/lib/i18n/server";

/** Services en liste éditoriale numérotée : au survol, la ligne se remplit de bleu pétrole. */
export async function Services() {
  const { t } = await getDictionary();
  return (
    <section id="services" data-nav="light" data-accent="sea" aria-labelledby="services-title" className="bg-white py-24 lg:py-36">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading  eyebrow={t.services.eyebrow} id="services-title" title={t.services.title} className="lg:col-span-7" />
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="text-lg leading-relaxed text-muted">
              {t.services.before} <Highlight>{t.services.highlight}</Highlight>
              {t.services.after}
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 border-t border-petrol-900/12">
          {services.map((s, i) => {
            const Icon = s.icon;
            const item = t.services.items[s.id];
            return (
              <Reveal as="li" key={s.id} delay={i * 0.04} y={16}>
                <Link
                  href="/#contact"
                  aria-label={`${item.title} — ${t.services.talk}`}
                  className="group relative isolate grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 overflow-hidden border-b border-petrol-900/12 py-7 sm:gap-x-8 lg:grid-cols-[4rem_minmax(0,1.1fr)_minmax(0,1fr)_auto] lg:py-9"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-petrol-900 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
                  />
                  <span className="font-mono text-xs font-semibold text-muted transition-colors duration-300 group-hover:text-apricot-300 lg:pl-4">
                    0{i + 1}
                  </span>
                  <span className="flex items-center gap-4 text-xl font-bold tracking-tight text-petrol-900 transition-all duration-300 group-hover:text-white sm:text-3xl motion-safe:lg:group-hover:translate-x-3">
                    <Icon aria-hidden="true" className="hidden h-6 w-6 shrink-0 text-sea-600 transition-colors group-hover:text-turquoise-400 sm:block" />
                    {item.title}
                  </span>
                  <span className="col-span-3 col-start-2 row-start-2 max-w-md leading-relaxed text-muted transition-colors duration-300 group-hover:text-turquoise-50/75 lg:col-span-1 lg:col-start-3 lg:row-start-1">
                    {item.description}
                  </span>
                  <span className="col-start-3 row-start-1 flex h-11 w-11 items-center justify-center rounded-full border border-petrol-900/15 text-petrol-900 transition-all duration-300 group-hover:rotate-45 group-hover:border-apricot-400 group-hover:bg-apricot-400 lg:col-start-4 lg:mr-4">
                    <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
