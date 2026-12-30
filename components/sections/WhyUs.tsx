import Link from "next/link";
import { HeartHandshake, Layers, MessageCircle, MousePointerClick, Puzzle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Highlight } from "@/components/ui/TextEffects";
import { getDictionary } from "@/lib/i18n/server";

const icons = [Puzzle, MessageCircle, Layers, MousePointerClick, HeartHandshake];

export async function WhyUs() {
  const { t } = await getDictionary();
  return (
    <section id="pourquoi-nous" data-nav="light" data-accent="sea" aria-labelledby="pourquoi-title" className="bg-turquoise-50 py-24 lg:py-36">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading  eyebrow={t.why.eyebrow} id="pourquoi-title" title={t.why.title} className="lg:col-span-7" />
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="text-lg leading-relaxed text-muted">
              {t.why.before} <Highlight>{t.why.highlight}</Highlight>
              {t.why.after}
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-[1.5rem] border border-petrol-900/10 bg-petrol-900/10 sm:grid-cols-2 lg:grid-cols-3">
          {t.why.reasons.map((r, i) => {
            const Icon = icons[i];
            return (
              <Reveal as="li" key={r.title} delay={i * 0.06} className="group relative bg-white p-8 transition-colors duration-500 hover:bg-cream sm:p-10">
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-turquoise-50 text-sea-600 transition-all duration-500 group-hover:bg-petrol-900 group-hover:text-white motion-safe:group-hover:-rotate-6">
                    <Icon aria-hidden="true" className="h-[22px] w-[22px]" />
                  </span>
                  <span aria-hidden="true" className="font-mono text-xs font-semibold text-petrol-900/30">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-bold tracking-tight text-petrol-900">{r.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{r.text}</p>
              </Reveal>
            );
          })}
          <li className="flex flex-col justify-between gap-8 bg-petrol-900 p-8 text-white sm:p-10">
            <p className="text-2xl font-bold leading-snug tracking-tight">{t.why.question}</p>
            <Link href="/#contact" className="inline-flex items-center gap-2 font-semibold text-apricot-300 underline-offset-4 hover:underline">
              {t.why.questionCta}
            </Link>
          </li>
        </ul>
      </Container>
    </section>
  );
}
