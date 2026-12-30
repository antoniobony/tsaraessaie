"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { useI18n } from "@/components/I18nProvider";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Highlight } from "@/components/ui/TextEffects";
import { useIntroDone } from "@/lib/intro";
import { Marquee } from "./Marquee";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Bandes verticales : position de chaque bande dans la zone visuelle, en fractions
 * (haut, bas). Leurs hauteurs décalées donnent le rythme de la composition.
 * `tint` : légère teinte aux couleurs de la marque sur certaines bandes.
 */
type StripDef = {
  top: number;
  bottom: number;
  tint?: "petrol" | "apricot";
  /** Vitesse de remontée au défilement (px). */
  speed: number;
  /** Flottement après l'arrivée : amplitude (px) et durée d'un cycle (s). */
  float: { amp: number; dur: number };
};

const STRIPS: StripDef[] = [
  { top: 0.14, bottom: 0.12, speed: 60, float: { amp: 12, dur: 5.6 } },
  { top: 0.05, bottom: 0.05, tint: "petrol", speed: 140, float: { amp: 18, dur: 7.2 } },
  { top: 0.0, bottom: 0.13, speed: 90, float: { amp: 9, dur: 4.8 } },
  { top: 0.09, bottom: 0.0, speed: 170, float: { amp: 20, dur: 6.6 } },
  { top: 0.02, bottom: 0.16, tint: "apricot", speed: 110, float: { amp: 14, dur: 5.2 } },
  { top: 0.11, bottom: 0.04, speed: 200, float: { amp: 16, dur: 7.8 } },
];
const GAP_PX = 10;

/** Photo découpée par les bandes (remplacez le fichier pour changer d'image, même nom). */
const HERO_PHOTO = "/images/hero-equipe.jpeg";

/** Une bande : glisse depuis la droite à l'arrivée, puis remonte à sa propre vitesse au défilement. */
function Strip({
  index,
  count,
  strip,
  play,
  progress,
  reduce,
}: {
  index: number;
  count: number;
  strip: StripDef;
  play: boolean;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const y = useTransform(progress, [0, 1], [0, reduce ? 0 : -strip.speed]);
  const h = 1 - strip.top - strip.bottom;
  const dir = index % 2 === 0 ? -1 : 1;
  /** Fin de l'animation d'arrivée de cette bande (s). */
  const arrival = 0.25 + index * 0.09 + 1.25;
  // L'affiche intérieure couvre toute la zone visuelle : chaque bande en montre sa propre tranche.
  const inner = {
    width: `calc(${count} * 100% + ${(count - 1) * GAP_PX}px)`,
    left: `calc(${-index} * (100% + ${GAP_PX}px))`,
    height: `${100 / h}%`,
    top: `${(-strip.top / h) * 100}%`,
  };
  return (
    <motion.div style={{ y }} className="relative h-full min-w-0 flex-1">
      {/* Flottement : démarre une fois la bande arrivée ; une bande sur deux part dans l'autre sens,
          avec des amplitudes et des durées différentes, pour qu'elles bougent les unes par rapport aux autres. */}
      <motion.div
        className="absolute inset-0"
        animate={
          play && !reduce
            ? { y: [0, dir * strip.float.amp, 0, -dir * strip.float.amp * 0.6, 0] }
            : { y: 0 }
        }
        transition={
          play && !reduce
            ? { duration: strip.float.dur, ease: "easeInOut", repeat: Infinity, delay: arrival + 0.1 }
            : { duration: 0.3 }
        }
      >
      <motion.div
        className="absolute inset-x-0 overflow-hidden rounded-full shadow-[0_30px_60px_-35px_rgba(3,26,36,0.6)]"
        style={{ top: `${strip.top * 100}%`, bottom: `${strip.bottom * 100}%` }}
        initial={{ x: "70vw", opacity: 0 }}
        animate={play ? { x: 0, opacity: 1 } : { x: "70vw", opacity: 0 }}
        transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1], delay: 0.25 + index * 0.09 }}
      >
        <div className="absolute" style={inner}>
          <Image
            src={HERO_PHOTO}
            alt=""
            fill
            priority={index < 2}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-center"
          />
        </div>
        {strip.tint ? (
          <div
            className={
              strip.tint === "petrol"
                ? "absolute inset-0 bg-petrol-700/45 mix-blend-multiply"
                : "absolute inset-0 bg-apricot-400/35 mix-blend-multiply"
            }
          />
        ) : null}
      </motion.div>
      </motion.div>
    </motion.div>
  );
}

/** Ligne du titre : glisse depuis un masque assez haut pour garder les accents. */
function TitleLine({ children, play, delay }: { children: React.ReactNode; play: boolean; delay: number }) {
  return (
    <span className="-my-[0.12em] block overflow-hidden py-[0.12em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={play ? { y: 0 } : { y: "105%" }}
        transition={{ duration: 0.95, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const { t } = useI18n();
  const play = useIntroDone();
  const reduce = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    transition: { duration: 0.8, ease, delay },
  });

  return (
    <section
      ref={sectionRef}
      id="accueil"
      data-nav="light"
      data-accent="petrol"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#EEF2F2]"
    >
      <Container className="grid flex-1 items-center gap-12 pb-10 pt-28 sm:pt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-14 lg:pb-14">
        {/* Colonne texte */}
        <motion.div style={{ y: textY }} className="relative z-10">
          <h1
            id="hero-title"
            className="mt-6 text-[clamp(2.6rem,12.5vw,5rem)] font-extrabold leading-[0.92] tracking-[-0.05em] text-petrol-950 lg:text-[clamp(3.4rem,5.5vw,5.4rem)]"
          >
            <span className="sr-only">{t.hero.titleSr}</span>
            <span aria-hidden="true">
              <TitleLine play={play} delay={0.1}>
                {t.hero.title1}
              </TitleLine>
              <TitleLine play={play} delay={0.2}>
                <span className="text-gradient">{t.hero.title2}</span>
                <span className="-ml-[0.08em] text-apricot-400">.</span>
              </TitleLine>
            </span>
          </h1>

          <motion.p {...fade(0.4)} className="mt-8 max-w-md text-pretty text-lg leading-relaxed text-muted">
            {t.hero.before}{" "}
            <Highlight play={play} delay={1.1}>
              {t.hero.highlight}
            </Highlight>{" "}
            {t.hero.after}
          </motion.p>

          <motion.div {...fade(0.55)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/#services" variant="primary" size="lg">
              {t.hero.primary}
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </ButtonLink>
          </motion.div>
        </motion.div>

        {/* Bandes verticales formant une affiche découpée */}
        <div aria-hidden="true" className="relative h-[clamp(20rem,95vw,30rem)] sm:h-[34rem] lg:h-[min(78svh,44rem)]">
          <div className="flex h-full" style={{ gap: GAP_PX }}>
            {STRIPS.map((s, i) => (
              <Strip key={i} index={i} count={STRIPS.length} strip={s} play={play} progress={scrollYProgress} reduce={reduce} />
            ))}
          </div>
        </div>
      </Container>

      {/*<div className="relative z-10">
        <Marquee />
      </div>*/}
    </section>
  );
}
