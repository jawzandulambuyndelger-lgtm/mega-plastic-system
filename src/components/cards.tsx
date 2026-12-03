import Image from "next/image";
import Link from "next/link";
import { type Product, productCategories, homeProductNames } from "@/lib/content";
import { getCopy, tx, type Locale } from "@/lib/i18n";
import { AssetPlaceholder } from "./ui";
import { Icon } from "./icon";

export function ProductCard({ product, locale, home = false }: { product: Product; locale: Locale; home?: boolean }) {
  const d = getCopy(locale);
  const name = tx(home && homeProductNames[product.slug] ? homeProductNames[product.slug] : product.name, locale);
  const category = productCategories.find(item => item.id === product.category)!;
  return <Link href={`/${locale}/products/${product.slug}`} className={`product-card ${product.imageType === "poster" ? "poster-card" : ""}`}>
    <div className="product-card-media">
      {product.image ? <Image src={product.image} alt={tx(product.name, locale)} fill sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 29vw" className="product-image" /> : <AssetPlaceholder locale={locale} compact />}

    </div>
    {product.imageType === "reference" && <span className="image-type-label">{d.referenceImage}</span>}
    <div className="product-card-content"><span className="card-category">{tx(category.name, locale)}</span><div className="card-title-row"><h3>{name}</h3><span className="card-arrow"><Icon name="arrowUpRight" size={20} /></span></div></div>
  </Link>;
}

