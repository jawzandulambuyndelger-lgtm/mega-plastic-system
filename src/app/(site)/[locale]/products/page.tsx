import { Suspense } from "react";
import { Catalog } from "@/components/catalog";
import { CatalogSkeleton, PageHero } from "@/components/ui";
import { getCopy } from "@/lib/i18n";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params); const d = getCopy(locale);
  return pageMetadata(locale, "/products", d.nav.products, d.products.intro, "/images/heroes/products.webp");
}

export default async function ProductsPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params); const d = getCopy(locale);
  return <><PageHero locale={locale} label={d.products.label} title={d.products.title} intro={d.products.intro} image={{ src: "/images/heroes/products.webp", alt: d.productsHeroPhoto, position: "72% center" }} /><section className="section catalog-section"><div className="container"><Suspense fallback={<CatalogSkeleton />}><Catalog locale={locale} /></Suspense></div></section></>;
}
