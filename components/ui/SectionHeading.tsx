import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { LineReveal } from "./TextEffects";

type SectionHeadingProps = {
  /** Numéro de section, ex. « 01 ». */
  index?: string;
  eyebrow: string;
  title: string;
  id?: string;
  children?: ReactNode;
  /** light : fond clair · dark : fond sombre · brand : fond turquoise foncé (#137A8A). */
  tone?: "light" | "dark" | "brand";
  className?: string;
};

/** Titre de section : sur-titre en police mono numérotée, titre révélé ligne par ligne. */
export function SectionHeading({ index, eyebrow, title, id, children, tone = "light", className }: SectionHeadingProps) {
  const dark = tone !== "light";
  const brand = tone === "brand";
  return (
    <div className={cn("max-w-3xl", className)}>
      <Reveal y={10}>
        <p
          className={cn(
            "mb-5 font-mono text-xs font-semibold uppercase tracking-[0.18em]",
            brand ? "text-white/90" : dark ? "text-turquoise-200" : "text-sea-600",
          )}
        >
          {index ? <span className={brand ? "text-apricot-100" : dark ? "text-apricot-300" : "text-apricot-400"}>{index} — </span> : null}
          {eyebrow}
        </p>
      </Reveal>
      <h2
        id={id}
        className={cn(
          "text-balance text-[clamp(2.1rem,4.6vw,3.9rem)] font-extrabold leading-[1.04] tracking-[-0.035em]",
          dark ? "text-white" : "text-petrol-900",
        )}
      >
        <LineReveal text={title} />
      </h2>
      {children ? (
        <Reveal delay={0.15}>
          <div className={cn("mt-6 text-pretty text-lg leading-relaxed", brand ? "text-white/85" : dark ? "text-turquoise-50/75" : "text-muted")}>
            {children}
          </div>
        </Reveal>
      ) : null}
    </div>
  );
}
