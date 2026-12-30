import { Ear, Feather, Gem, Handshake, Lightbulb } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollText } from "@/components/ui/TextEffects";
import { getDictionary } from "@/lib/i18n/server";

const icons = [Ear, Handshake, Feather, Gem, Lightbulb];

/**
 * Section « À propos » sur le turquoise foncé du logo (#137A8A) : manifeste révélé au défilement + valeurs.
 * Textes en blanc (≥ 85 %) pour rester lisibles sur ce fond.
 */
export async function Manifesto() {
  const { t } = await getDictionary();
  return (
    <section
      id="a-propos"
      data-nav="dark"
      data-accent="apricot"
      aria-labelledby="approche-title"
      className="relative overflow-hidden bg-sea-600 py-24 text-white lg:py-36"
    >
      {/* Anneaux discrets, écho du symbole du logo */}
      <svg aria-hidden="true" viewBox="0 0 400 400" className="pointer-events-none absolute -right-48 -top-48 h-[40rem] w-[40rem] opacity-[0.12]">
        <circle cx="200" cy="200" r="110" fill="none" stroke="#fff" strokeWidth="1.5" />
        <circle cx="200" cy="200" r="150" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="4 10" />
        <circle cx="200" cy="200" r="190" fill="none" stroke="#fff" strokeWidth="1.5" />
      </svg>

      <Container className="relative">
        <SectionHeading  eyebrow={t.about.eyebrow} id="approche-title" title={t.about.title} tone="brand" />

        <ScrollText
          className="mt-14 max-w-5xl text-[clamp(1.5rem,3.2vw,2.6rem)] font-semibold leading-[1.25] tracking-[-0.02em] text-white"
          text={t.about.manifesto}
        />

        <div className="mt-20 grid gap-10 border-t border-white/20 pt-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white/90">{t.about.valuesLabel}</p>
          </Reveal>
          <ol className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:col-span-9">
            {t.about.values.map((p, i) => {
              const Icon = icons[i];
              return (
                <Reveal as="li" key={p.title} delay={i * 0.06} className="group">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-colors duration-300 group-hover:border-apricot-400 group-hover:bg-apricot-400 group-hover:text-petrol-950">
                      <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                    </span>
                    <h3 className="text-xl font-bold">{p.title}</h3>
                  </div>
                  <p className="mt-3 max-w-sm leading-relaxed text-white/85">{p.text}</p>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
