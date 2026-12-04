import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { locales } from "@/lib/i18n";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { siteUrl } from "@/lib/metadata";
import { company } from "@/lib/content";
import { montserrat } from "@/lib/font";
import "@/app/globals.css";
import "@/app/home.css";
import "@/app/readability.css";
import "@/app/hero.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "MEGAPLASTIC SYSTEMS", template: "%s | MEGAPLASTIC SYSTEMS" },
  applicationName: "MEGAPLASTIC SYSTEMS",
  icons: { icon: "/favicon.png", apple: "/apple-icon.png" },
  robots: { index: true, follow: true },
};

export function generateStaticParams() { return locales.map(locale => ({ locale })); }

export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const structuredData = {
    "@context": "https://schema.org", "@type": "Organization", name: company.name.mn, alternateName: company.name.en, url: siteUrl, foundingDate: "2013", logo: `${siteUrl}/images/brand/logo-original.webp`, email: company.email, telephone: ["+97699091783", "+97699214163"], sameAs: [company.instagram, company.facebook], address: { "@type": "PostalAddress", streetAddress: "Сонгинохайрхан дүүрэг, 20-р хороо, Сонсголонгийн гудамж, Мегапластик Системс ХХК-ийн байр", addressLocality: "Улаанбаатар", addressCountry: "MN" },
  };
  return <html lang={locale} className={montserrat.variable} data-scroll-behavior="smooth"><body>
    <Header locale={locale} />
    <main id="main" tabIndex={-1}>{children}</main>
    <Footer locale={locale} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
  </body></html>;
}
