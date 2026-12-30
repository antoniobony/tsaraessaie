"use client";

import { useI18n } from "@/components/I18nProvider";
import { stack } from "@/data/stack";

/** Bandeau défilant des technologies (pause au survol, arrêté si « réduire les animations »). */
export function Marquee() {
  const { locale, t } = useI18n();
  const names = stack.map((s) => (typeof s === "string" ? s : s[locale]));
  const items = [...names, ...names];
  return (
    <div data-nav="light" data-accent="petrol" className="border-y border-petrol-900/8 bg-white py-5">
      <p className="sr-only">
        {t.marquee.sr}&nbsp;: {names.join(", ")}.
      </p>
      <div className="mask-fade-x group flex overflow-hidden" aria-hidden="true">
        <ul className="flex w-max shrink-0 animate-marquee items-center gap-10 pr-10 group-hover:[animation-play-state:paused]">
          {items.map((s, i) => (
            <li key={i} className="flex items-center gap-2.5 whitespace-nowrap text-sm font-semibold text-petrol-900/70">
              <span className={`h-1.5 w-1.5 rounded-full ${i % 3 === 0 ? "bg-apricot-400" : i % 3 === 1 ? "bg-turquoise-500" : "bg-sea-600"}`} />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
