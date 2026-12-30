"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/I18nProvider";
import { Container } from "@/components/ui/Container";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { navLinks, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Barre de navigation fine : logo à gauche, liens discrets ; sur mobile, une icône ouvre le menu plein écran.
 * Elle prend les couleurs de la section qui se trouve juste sous elle :
 *  - son fond reprend exactement la couleur de fond de cette section (lue dans le CSS) ;
 *  - data-nav="light" | "dark" sur chaque section → textes et logo clairs ou sombres ;
 *  - data-accent="petrol" | "sea" | "turquoise" | "apricot" → couleur du lien actif.
 */

type Theme = "light" | "dark";
type Accent = "petrol" | "sea" | "turquoise" | "apricot";

const ACCENTS: Record<Accent, { bg: string; text: string }> = {
  petrol: { bg: "bg-petrol-900", text: "text-white" },
  sea: { bg: "bg-sea-600", text: "text-white" },
  turquoise: { bg: "bg-turquoise-400", text: "text-petrol-950" },
  apricot: { bg: "bg-apricot-400", text: "text-petrol-950" },
};

/** "#rrggbb" ou "rgb(r, g, b)" → [r, g, b] */
function toRgb(color: string): [number, number, number] {
  const hex = color.trim().match(/^#([0-9a-f]{6})$/i);
  if (hex) {
    const n = parseInt(hex[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const parts = color.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0];
  return [parts[0], parts[1], parts[2]];
}

export function Navbar() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("accueil");
  const [theme, setTheme] = useState<Theme>("light");
  const [accent, setAccent] = useState<Accent>("petrol");
  const [bg, setBg] = useState<string>("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Zone située juste sous le bord bas de la barre → fond, thème et accent de la barre.
  // Si plusieurs zones se chevauchent (ex. le bandeau défilant dans le hero), la plus petite gagne.
  useEffect(() => {
    let raf = 0;
    const bodyBg = () => getComputedStyle(document.body).backgroundColor;
    const update = () => {
      raf = 0;
      const line = (headerRef.current?.offsetHeight ?? 64) + 0.5;
      const zones = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
      let zone: HTMLElement | undefined;
      let best = Infinity;
      for (const z of zones) {
        const r = z.getBoundingClientRect();
        if (r.top <= line && r.bottom > line && r.height < best) {
          zone = z;
          best = r.height;
        }
      }
      if (!zone) return;
      const gradient = zone.dataset.navGradient; // ex. "#FDEEDD,#E8F6F4" (dégradé vertical du fond)
      if (gradient) {
        const [from, to] = gradient.split(",").map(toRgb);
        const r = zone.getBoundingClientRect();
        const k = Math.min(Math.max((line - r.top) / r.height, 0), 1);
        const mix = from.map((c, i) => Math.round(c + (to[i] - c) * k));
        setBg(`rgb(${mix.join(", ")})`);
      } else {
        const color = getComputedStyle(zone).backgroundColor;
        const transparent = color === "transparent" || /rgba\(.*,\s*0\)$/.test(color);
        setBg(transparent ? bodyBg() : color);
      }
      setTheme(zone.dataset.nav === "dark" ? "dark" : "light");
      setAccent((zone.dataset.accent as Accent) ?? "petrol");
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // Section au centre de l'écran → lien actif.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.split("#")[1]);
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Menu plein écran : Échap pour fermer, défilement bloqué.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Le menu ouvert est toujours sombre.
  const dark = theme === "dark" || open;
  // Sur fond sombre, l'accent bleu pétrole manquerait de contraste : il passe en turquoise.
  const accentStyle = ACCENTS[dark && accent === "petrol" ? "turquoise" : accent];

  return (
    <header
      ref={headerRef}
      // Fond = couleur exacte de la section sous la barre : la barre et le contenu forment un seul aplat.
      style={{ backgroundColor: open ? undefined : bg || undefined }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,color] duration-300",
        dark ? "text-white" : "text-petrol-950",
        open ? "bg-petrol-950" : !bg && "bg-[#EEF2F2]",
      )}
    >
      <a
        href="#contenu"
        className="sr-only rounded-md bg-petrol-900 px-4 py-2 font-bold text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-3"
      >
        {t.nav.skip}
      </a>

      <div className="mx-auto flex h-16 w-full max-w-[100rem] items-center gap-8 px-5 sm:px-8 lg:px-10">
        {/* Logo : version claire ou sombre selon la section (fondu enchaîné) */}
        <Link href="/#accueil" aria-label={t.nav.home} className="relative block h-9 w-[168px] shrink-0">
          <Image
            src={siteConfig.logo.light}
            alt="Tsarahonenana"
            fill
            priority
            unoptimized
            className={cn("object-contain object-left transition-opacity duration-500", dark ? "opacity-0" : "opacity-100")}
          />
          <Image
            src={siteConfig.logo.dark}
            alt=""
            fill
            priority
            unoptimized
            className={cn("object-contain object-left transition-opacity duration-500", dark ? "opacity-100" : "opacity-0")}
          />
        </Link>

        <nav aria-label={t.nav.main} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative isolate block rounded-full px-4 py-2 text-[0.95rem] font-semibold transition-colors duration-300",
                      isActive ? accentStyle.text : dark ? "text-white/90 hover:text-white" : "text-petrol-950/65 hover:text-petrol-950",
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-pill"
                        aria-hidden="true"
                        className={cn("absolute inset-0 -z-10 rounded-full transition-colors duration-500", accentStyle.bg)}
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    ) : null}
                    {t.nav.links[link.id]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden sm:block">
            <LanguageSwitcher dark={dark} />
          </div>
          {/* Mobile uniquement : les liens n'ont pas la place de s'afficher dans la barre */}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-plein-ecran"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className={cn(
              "inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors duration-300 lg:hidden",
              dark ? "hover:bg-white/10" : "hover:bg-petrol-950/5",
            )}
          >
            {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu plein écran */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu-plein-ecran"
            key="menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="h-[calc(100dvh-4rem)] overflow-y-auto bg-petrol-950 text-white lg:hidden"
          >
            <nav aria-label={t.nav.mobile}>
              <Container className="grid min-h-full gap-12 py-10 lg:grid-cols-12 lg:py-16">
                <ul className="lg:col-span-8">
                  {navLinks.map((link, i) => {
                    const isActive = active === link.id;
                    return (
                      <li key={link.href} className="overflow-hidden border-b border-white/10">
                        <motion.div
                          initial={{ y: "100%" }}
                          animate={{ y: 0 }}
                          transition={{ duration: 0.55, delay: 0.15 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <Link
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="group flex items-baseline gap-5 py-5 text-4xl font-extrabold tracking-tight transition-colors hover:text-turquoise-200 sm:text-6xl"
                          >
                            <span className="font-mono text-xs font-semibold text-apricot-300">0{i + 1}</span>
                            {t.nav.links[link.id]}
                            {isActive ? (
                              <span className="ml-auto self-center rounded-full border border-white/20 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-turquoise-200">
                                {t.nav.youAreHere}
                              </span>
                            ) : null}
                          </Link>
                        </motion.div>
                      </li>
                    );
                  })}
                </ul>
                <motion.div
                  className="flex flex-col justify-end gap-6 lg:col-span-4"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <div className="sm:hidden">
                    <LanguageSwitcher dark />
                  </div>
                </motion.div>
              </Container>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
