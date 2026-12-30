import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { LineReveal } from "@/components/ui/TextEffects";
import { navLinks, siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { getDictionary } from "@/lib/i18n/server";
import { CurrentYear } from "./CurrentYear";

export async function Footer() {
  const { t } = await getDictionary();
  const { email, phone, address } = siteConfig.contact;
  const socials = siteConfig.social.filter((s): s is { label: string; href: string } => !!s.href);
  const hasContact = Boolean(email || phone || address);
  const label = "mb-5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-turquoise-200";

  return (
    <footer data-nav="dark" data-accent="apricot" className="relative overflow-hidden bg-petrol-950 text-turquoise-50/75">
      <Container className="pt-1 lg:pt-2">
        <div className="mt-10 grid gap-12 border-t border-white/10 pt-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="dark" height={38} label={t.nav.home} />
            <p className="mt-6 max-w-sm leading-relaxed">{t.meta.shortDescription}</p>
          </div>

          <nav aria-labelledby="footer-nav" className="lg:col-span-2">
            <h2 id="footer-nav" className={label}>
              {t.footer.navigation}
            </h2>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {t.nav.links[link.id]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className={label}>{t.footer.services}</h2>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href="/#services" className="transition-colors hover:text-white">
                    {t.services.items[s.id].title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className={label}>{t.footer.contact}</h2>
            <ul className="space-y-3">
              {email ? (
                <li>
                  <a href={`mailto:${email}`} className="inline-flex items-center gap-2 hover:text-white">
                    <Mail aria-hidden="true" className="h-4 w-4 text-turquoise-400" />
                    {email}
                  </a>
                </li>
              ) : null}
              {phone ? (
                <li>
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 hover:text-white">
                    <Phone aria-hidden="true" className="h-4 w-4 text-turquoise-400" />
                    {phone}
                  </a>
                </li>
              ) : null}
              {address ? (
                <li className="inline-flex items-start gap-2">
                  <MapPin aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-turquoise-400" />
                  <span>{address}</span>
                </li>
              ) : null}
              {!hasContact ? (
                <li>
                  <Link href="/#contact" className="inline-flex items-center gap-2 hover:text-white">
                    <Mail aria-hidden="true" className="h-4 w-4 text-turquoise-400" />
                    {t.footer.writeUs}
                  </Link>
                </li>
              ) : null}
            </ul>
            {socials.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={t.footer.social}>
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-sm font-semibold hover:border-white/40 hover:text-white"
                    >
                      {s.label}
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                      <span className="sr-only">{t.footer.newTab}</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {siteConfig.name}. {t.footer.rights}
          </p>
          <p className="font-semibold text-turquoise-200">{t.meta.tagline}</p>
          
        </div>
      </Container>
    </footer>
  );
}
