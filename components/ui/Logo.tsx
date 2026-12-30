import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  /** "light" pour les fonds clairs, "dark" pour les fonds sombres. */
  variant?: "light" | "dark";
  /** Hauteur affichée en pixels. */
  height?: number;
  className?: string;
  priority?: boolean;
  /** Nom accessible du lien (traduit). */
  label?: string;
};

/** Logo officiel Tsarahonenana (fichier SVG vectoriel de /public/images). */
export function Logo({ variant = "light", height = 40, className, priority, label = "Tsarahonenana" }: LogoProps) {
  const width = Math.round(height * siteConfig.logo.ratio);
  return (
    <Link
      href="/#accueil"
      aria-label={label}
      className={cn("inline-flex shrink-0 items-center rounded-md", className)}
    >
      <Image
        src={variant === "dark" ? siteConfig.logo.dark : siteConfig.logo.light}
        alt="Tsarahonenana"
        width={width}
        height={height}
        priority={priority}
        unoptimized
        style={{ height, width: "auto" }}
      />
    </Link>
  );
}
