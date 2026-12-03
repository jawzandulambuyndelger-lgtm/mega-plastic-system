import type { Metadata } from "next";
import { company } from "./content";
import { type Locale, tx } from "./i18n";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://megaplastic.mn").replace(/\/$/, "");

export function pageMetadata(locale: Locale, path: string, title: string, description: string, image = "/images/projects/khadat-villa-2.webp"): Metadata {
  const url = `${siteUrl}/${locale}${path}`;
  return {
    title: { absolute: `${title} | MEGAPLASTIC SYSTEMS` },
    description,
    alternates: { canonical: url, languages: { mn: `${siteUrl}/mn${path}`, en: `${siteUrl}/en${path}`, "x-default": `${siteUrl}/mn${path}` } },
    openGraph: { title: `${title} | MEGAPLASTIC SYSTEMS`, description, url, siteName: "MEGAPLASTIC SYSTEMS", locale: locale === "mn" ? "mn_MN" : "en_US", alternateLocale: locale === "mn" ? "en_US" : "mn_MN", type: "website", images: [{ url: `${siteUrl}${image}`, alt: tx(company.name, locale) }] },
    twitter: { card: "summary_large_image", title, description, images: [`${siteUrl}${image}`] },
  };
}
