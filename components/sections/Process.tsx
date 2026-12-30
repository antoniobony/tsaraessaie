"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Code, PenTool, Rocket, Search } from "lucide-react";
import { useRef } from "react";
import { useI18n } from "@/components/I18nProvider";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = [Search, PenTool, Code, Rocket];

/** Couleurs du dégradé vertical du fond (haut → bas). La barre de navigation lit les mêmes valeurs. */
const GRADIENT_FROM = "#FDEEDD"; // orange doux
const GRADIENT_TO = "#E8F6F4"; // turquoise clair

/** Processus en timeline verticale ; la ligne se remplit au rythme du défilement. */
export function Process() {
  const { t } = useI18n();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section
      id="processus"
      data-nav="light"
      data-accent="petrol"
      data-nav-gradient={`${GRADIENT_FROM},${GRADIENT_TO}`}
      aria-labelledby="processus-title"
      className="py-24 lg:py-36"
      style={{ background: `linear-gradient(180deg, ${GRADIENT_FROM} 0%, ${GRADIENT_TO} 100%)` }}
    >
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading  eyebrow={t.process.eyebrow} id="processus-title" title={t.process.title}>
              <p>{t.process.intro}</p>
            </SectionHeading>
          </div>
        </div>

        <ol ref={listRef} className="relative lg:col-span-6 lg:col-start-7">
          <div aria-hidden="true" className="absolute bottom-6 left-[1.1875rem] top-6 w-[2px] bg-petrol-900/10">
            <motion.div style={{ scaleY: fill }} className="h-full w-full origin-top bg-gradient-to-b from-apricot-400 to-turquoise-500" />
          </div>
          {t.process.steps.map((s, i) => {
            const Icon = icons[i];
            return (
              <Reveal as="li" key={i} delay={0.05} className="relative grid grid-cols-[2.5rem_1fr] gap-6 pb-14 last:pb-0">
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-petrol-900 text-white ring-4 ring-white/80">
                  <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                </span>
                <div className="pt-1">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-sea-600">
                    {t.process.step} 0{i + 1}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-petrol-900">{s.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted">{s.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.process.tagsLabel}>
                    {s.tags.map((tag) => (
                      <li key={tag} className="rounded-md border border-petrol-900/10 bg-white/70 px-2.5 py-1 font-mono text-[0.7rem] font-medium text-petrol-900/80">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
