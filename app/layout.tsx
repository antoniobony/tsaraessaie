import "@fontsource-variable/nunito";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/Footer";
import { HashLinkHandler } from "@/components/layout/HashLinkHandler";
import { IntroLoader } from "@/components/layout/IntroLoader";
import { Navbar } from "@/components/layout/Navbar";
import { I18nProvider } from "@/components/I18nProvider";
import { Providers } from "@/components/Providers";
import { siteConfig } from "@/data/site";
import { getDictionary } from "@/lib/i18n/server";

/** Métadonnées (titre, description, partage) dans la langue de la visite. */
export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t.meta.title, template: "%s · Tsarahonenana" },
    description: t.meta.description,
    applicationName: siteConfig.name,
    keywords:
      locale === "en"
        ? ["software development agency", "web development", "custom applications", "API", "automation", "artificial intelligence", "UI/UX design", "Madagascar", "Tsarahonenana"]
        : ["agence de développement informatique", "développement web", "application sur mesure", "API", "automatisation", "intelligence artificielle", "UI/UX design", "Madagascar", "Tsarahonenana"],
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_US" : "fr_FR",
      alternateLocale: locale === "en" ? ["fr_FR"] : ["en_US"],
      url: "/",
      siteName: siteConfig.name,
      title: t.meta.title,
      description: t.meta.description,
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#0B4F6C",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale } = await getDictionary();
  return (
    <html lang={locale}>
      <body>
        <I18nProvider locale={locale}>
          <IntroLoader />
          <HashLinkHandler />
          <Providers>
            <Navbar />
            <main id="contenu">{children}</main>
            <Footer />
          </Providers>
        </I18nProvider>
      </body>
    </html>
  );
}
