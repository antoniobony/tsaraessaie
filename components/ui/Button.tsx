import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "accent" | "secondary" | "ghostLight" | "light";
type Size = "md" | "lg";

const base =
  "group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-out disabled:cursor-not-allowed disabled:opacity-60 motion-safe:active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary: "bg-petrol-900 text-white hover:bg-petrol-700 hover:shadow-[0_12px_30px_-12px_rgba(6,43,58,0.7)]",
  accent: "bg-apricot-400 text-petrol-900 hover:bg-apricot-300 hover:shadow-[0_12px_30px_-12px_rgba(244,162,89,0.8)]",
  secondary: "border border-petrol-900/15 bg-white/70 text-petrol-900 backdrop-blur hover:border-petrol-900/40 hover:bg-white",
  ghostLight: "border border-white/25 text-white hover:border-white/60 hover:bg-white/10",
  light: "bg-white text-petrol-900 hover:bg-apricot-100",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-13 px-7 text-[0.95rem]",
};

type CommonProps = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

/** Lien stylé en bouton (navigation interne). */
export function ButtonLink({
  variant,
  size,
  className,
  children,
  ...props
}: CommonProps & Omit<ComponentProps<typeof Link>, "className">) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}

/** Vrai bouton (actions, formulaires). */
export function Button({
  variant,
  size,
  className,
  children,
  ...props
}: CommonProps & Omit<ComponentProps<"button">, "className">) {
  return (
    <button className={buttonClasses(variant, size, className)} {...props}>
      {children}
    </button>
  );
}
