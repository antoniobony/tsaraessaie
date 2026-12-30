"use client";

import { animate, motion, useInView, useMotionValue, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * La police a une large marge à gauche du point et de la virgule : en grand titre,
 * on la resserre pour éviter l'effet « ensemble . ».
 */
function Word({ text }: { text: string }) {
  const m = text.match(/^(.*?)([.,]+)$/);
  if (!m || !m[1]) return <>{text}</>;
  return (
    <>
      {m[1]}
      <span className="-ml-[0.1em]">{m[2]}</span>
    </>
  );
}

/**
 * Révèle un texte mot par mot, chaque mot glissant depuis un masque
 * (effet des grands titres éditoriaux). `play` permet d'attendre la fin de l'intro.
 */
export function LineReveal({
  text,
  className,
  delay = 0,
  play,
  stagger = 0.045,
}: {
  text: string;
  className?: string;
  delay?: number;
  /** Si fourni, l'animation suit ce booléen au lieu de l'entrée à l'écran. */
  play?: boolean;
  stagger?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const show = play ?? inView;
  // La ponctuation française (« ? », « : »…) reste collée au mot qui la précède.
  const words = text.split(" ").reduce<string[]>((acc, w) => {
    if (/^[?!:;»]$/.test(w) && acc.length) acc[acc.length - 1] += "\u00a0" + w;
    else acc.push(w);
    return acc;
  }, []);
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className="inline-block whitespace-nowrap"
              initial={{ y: "110%" }}
              animate={show ? { y: 0 } : { y: "110%" }}
              transition={{ duration: 0.8, ease, delay: delay + i * stagger }}
            >
              <Word text={w} />
              {i < words.length - 1 ? "\u00a0" : ""}
            </motion.span>
          </span>
        ))}
      </span>
    </span>
  );
}

/** Mot surligné : un bloc orange se déploie derrière le texte (effet « surligneur »). */
export function Highlight({ children, delay = 0.3, play }: { children: ReactNode; delay?: number; play?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const show = play ?? inView;
  return (
    <span ref={ref} className="relative isolate inline-block whitespace-nowrap px-1 font-bold text-petrol-900">
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 -z-10 origin-left rounded-[4px] bg-apricot-400"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: show ? 1 : 0 }}
        transition={{ duration: 0.7, ease, delay }}
      />
      <span className="relative">{children}</span>
    </span>
  );
}

/** Nombre qui défile jusqu'à sa valeur quand il apparaît à l'écran. */
export function CountUp({ to, pad = 2, suffix = "", play }: { to: number; pad?: number; suffix?: string; play?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const show = play ?? inView;
  const value = useMotionValue(0);
  const [display, setDisplay] = useState("0".padStart(pad, "0"));

  useEffect(() => {
    if (!show) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const unsub = value.on("change", (v) => setDisplay(String(Math.round(v)).padStart(pad, "0")));
    const controls = animate(value, to, { duration: reduce ? 0 : 1.4, ease });
    return () => {
      controls.stop();
      unsub();
    };
  }, [show, to, pad, value]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">
        {display}
        {suffix}
      </span>
      <span className="sr-only">
        {to}
        {suffix}
      </span>
    </span>
  );
}

function ScrollWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {word}{" "}
    </motion.span>
  );
}

/** Paragraphe qui s'éclaire mot à mot au rythme du défilement. */
export function ScrollText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={cn("relative", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <ScrollWord key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </span>
    </p>
  );
}
