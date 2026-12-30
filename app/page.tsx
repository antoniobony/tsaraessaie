import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { getDictionary } from "@/lib/i18n/server";

export default async function HomePage() {
  const { locale, t } = await getDictionary();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.logo.light}`,
    description: t.meta.description,
    inLanguage: locale,
    slogan: t.meta.tagline,
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
    ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}),
    knowsAbout: services.map((s) => t.services.items[s.id].title),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Manifesto />
      <Services />
      <Process />
      <Projects />
      <WhyUs />
      <Contact />
    </>
  );
}
