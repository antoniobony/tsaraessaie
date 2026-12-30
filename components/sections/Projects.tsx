"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Info } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useI18n } from "@/components/I18nProvider";
import { Container } from "@/components/ui/Container";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectCategories, projects, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";

type Filter = "all" | ProjectCategory;
const filters: Filter[] = ["all", ...projectCategories];

export function Projects() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const onlyDemos = projects.every((p) => p.status === "demo");

  return (
    <section id="produits" data-nav="dark" data-accent="apricot" aria-labelledby="produits-title" className="bg-petrol-700 py-24 text-white lg:py-36">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading  eyebrow={t.projects.eyebrow} id="produits-title" title={t.projects.title} tone="dark" className="lg:col-span-7" />
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="text-lg leading-relaxed text-turquoise-50/80">
              {t.projects.intro}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div role="group" aria-label={t.projects.filterLabel} className="mt-12 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={cn(
                  "relative min-h-11 cursor-pointer rounded-full px-5 text-sm font-semibold transition-colors",
                  filter === f ? "text-petrol-900" : "border border-white/25 text-white hover:border-white/60 hover:bg-white/10",
                )}
              >
                {filter === f ? (
                  <motion.span layoutId="project-filter" className="absolute inset-0 -z-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                ) : null}
                <span className="relative">{f === "all" ? t.projects.all : t.projects.categories[f]}</span>
              </button>
            ))}
          </div>
        </Reveal>
        <p className="sr-only" aria-live="polite">
          {t.projects.shown(visible.length)}
        </p>

        <motion.ul layout className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, i) => {
              const item = t.projects.items[project.slug];
              return (
              <motion.li
                layout
                key={project.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (i % 2) * 0.1 }}
                className={cn(i % 2 === 1 && "md:mt-20")}
              >
                <article className="group">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-turquoise-50">
                    <div className="absolute inset-0 p-8 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.04] sm:p-12">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={`${t.projects.screenshot} ${item.title}`}
                          fill
                          sizes="(min-width: 768px) 50vw, 100vw"
                          className="object-cover"
                        />
                      ) : (
                        <ProjectVisual kind={project.visual} />
                      )}
                    </div>
                    {project.status === "demo" ? (
                      <span className="absolute left-4 top-4 rounded-full bg-petrol-900 px-3 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-white">
                        {t.projects.demoBadge}
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-6 flex items-start justify-between gap-6">
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-turquoise-200">{t.projects.categories[project.category]}</p>
                      <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">{item.title}</h3>
                      <p className="mt-2 max-w-md leading-relaxed text-turquoise-50/75">{item.summary}</p>
                    </div>
                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t.projects.view(item.title)}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-all hover:rotate-45 hover:bg-apricot-400 hover:text-petrol-900"
                      >
                        <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
                      </a>
                    ) : null}
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.projects.tagsLabel}>
                    {item.tags.map((tag) => (
                      <li key={tag} className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1 font-mono text-[0.7rem] font-medium text-white/85">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </Container>
    </section>
  );
}
