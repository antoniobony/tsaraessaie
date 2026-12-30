"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  /** Décalage vertical de départ, en pixels. */
  y?: number;
  as?: "div" | "li" | "article";
  className?: string;
} & Omit<HTMLMotionProps<"div">, "children" | "className">;

/**
 * Fait apparaître son contenu en douceur lorsqu'il entre dans l'écran.
 * Avec « réduire les animations », MotionConfig (reducedMotion="user")
 * supprime le déplacement et ne garde qu'un fondu.
 */
export function Reveal({ children, delay = 0, y = 24, as = "div", className, ...rest }: RevealProps) {
  const Component = as === "li" ? motion.li : as === "article" ? motion.article : motion.div;
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      {...(rest as object)}
    >
      {children}
    </Component>
  );
}
