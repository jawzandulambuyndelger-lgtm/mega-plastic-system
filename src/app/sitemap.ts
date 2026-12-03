import type { MetadataRoute } from "next";
import { products } from "@/lib/content";
import { locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/products", "/projects", "/technology", "/contact", ...products.map(item => `/products/${item.slug}`)];
  return paths.flatMap(path => locales.map(locale => ({ url: `${siteUrl}/${locale}${path}`, alternates: { languages: { mn: `${siteUrl}/mn${path}`, en: `${siteUrl}/en${path}` } }, changeFrequency: "monthly" as const, priority: path === "" ? 1 : path.split("/").length > 2 ? 0.6 : 0.8 })));
}
