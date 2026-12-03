import Image from "next/image";
import { notFound } from "next/navigation";
import { products, productCategories } from "@/lib/content";
import { getCopy, tx, locales } from "@/lib/i18n";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { AssetPlaceholder, Eyebrow, PageHero, SectionHeading, TextLink } from "@/components/ui";
import { ProductCard } from "@/components/cards";
import { Reveal } from "@/components/reveal";
import { Icon } from "@/components/icon";

type Params = Promise<{ locale: string; slug: string }>;
export const dynamicParams = false;
export function generateStaticParams() { return locales.flatMap(locale => products.map(product => ({ locale, slug: product.slug }))); }
export async function generateMetadata({ params }: { params: Params }) {
  const locale = await resolveLocale(params); const { slug } = await params;
  const product = products.find(item => item.slug === slug); if (!product) notFound();
  return pageMetadata(locale, `/products/${slug}`, tx(product.name, locale), tx(product.description, locale), product.image || "/images/brand/logo-original.webp");
}

export default async function ProductDetailPage({ params }: { params: Params }) {
  const locale = await resolveLocale(params); const { slug } = await params; const d = getCopy(locale);
  const product = products.find(item => item.slug === slug); if (!product) notFound();
  const category = productCategories.find(item => item.id === product.category)!;
  const related = products.filter(item => item.category === product.category && item.slug !== slug).slice(0, 3);
  return <>
    <PageHero locale={locale} label={tx(product.name, locale)} title={tx(product.name, locale)} intro={tx(category.name, locale)} breadcrumb={{ label: d.nav.products, href: `/${locale}/products?category=${product.category}` }} />
    <section className="section"><div className="container product-detail-grid"><Reveal><div className={`product-detail-media ${product.imageType === "poster" ? "detail-poster" : ""}`}>{product.image ? <Image src={product.image} alt={tx(product.name, locale)} fill sizes="(max-width: 800px) 90vw, 45vw" priority className="product-image" /> : <AssetPlaceholder locale={locale} />}</div></Reveal><Reveal delay={80} className="product-detail-copy"><Eyebrow>{d.overview}</Eyebrow><h2>{tx(product.name, locale)}</h2><p className="lead">{tx(product.description, locale)}</p><h3>{d.mainFeatures}</h3><ul className="feature-list">{product.features.map((feature, index) => <li key={index}><Icon name="check" size={18} /><span>{tx(feature, locale)}</span></li>)}</ul><div className="specification-note"><Icon name="info" size={21} /><div><p>{d.specificationNote}</p>{product.note && <p>{tx(product.note, locale)}</p>}</div></div></Reveal></div></section>
    <section className="section section-muted"><div className="container"><SectionHeading label={d.nav.products} title={d.relatedProducts}><TextLink href={`/${locale}/products?category=${product.category}`}>{tx(category.name, locale)}</TextLink></SectionHeading><div className="product-grid">{related.map((item, index) => <Reveal key={item.slug} delay={index * 65}><ProductCard product={item} locale={locale} /></Reveal>)}</div></div></section>
  </>;
}
