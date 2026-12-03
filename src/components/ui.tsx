import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { getCopy, type Locale } from "@/lib/i18n";
import { Icon } from "./icon";
import { Reveal } from "./reveal";

export function ButtonLink({ href, children, variant = "blue", className = "", arrow = true, icon = "arrowUpRight" }: { href: string; children: ReactNode; variant?: "blue" | "white" | "outline" | "light"; className?: string; arrow?: boolean; icon?: string }) {
  return <Link href={href} className={`button button-${variant} ${className}`}>{children}{arrow && <Icon name={icon} size={18} />}</Link>;
}

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return <Link href={href} className={`text-link ${className}`}>{children}<Icon name="arrow" size={20} /></Link>;
}

export function Eyebrow({ children, light = false, className = "" }: { children: ReactNode; light?: boolean; className?: string }) {
  return <p className={`eyebrow ${light ? "eyebrow-light" : ""} ${className}`}><span aria-hidden="true" />{children}</p>;
}

export function SectionHeading({ label, title, body, children, light = false }: { label: string; title: string; body?: string; children?: ReactNode; light?: boolean }) {
  return <Reveal className={`section-heading ${light ? "on-dark" : ""}`}>
    <div><Eyebrow light={light}>{label}</Eyebrow><h2 className="display-2 preserve-lines">{title}</h2></div>
    {(body || children) && <div className="section-heading-aside">{body && <p className="body-copy">{body}</p>}{children}</div>}
  </Reveal>;
}

export function PageHero({ locale, label, title, intro, breadcrumb, image, tone = "navy" }: {
  locale: Locale;
  label: string;
  title: string;
  intro: string;
  breadcrumb?: { label: string; href: string };
  image?: { src: string; alt: string; position?: string };
  tone?: "navy" | "steel";
}) {
  const d = getCopy(locale);
  return <section className={`page-hero page-hero-animated${image ? " page-hero-with-image" : ""}${tone === "steel" ? " page-hero-steel" : ""}`} data-page-hero>
    {image ? <><div className="page-hero-photo"><Image src={image.src} alt={image.alt} className="hero-image-reveal" style={image.position ? { objectPosition: image.position } : undefined} fill sizes="100vw" quality={85} priority /></div><div className="page-hero-shade" aria-hidden="true" /></> : <div className="page-hero-grid" aria-hidden="true" />}
    <div className="hero-ambient-glow" aria-hidden="true" />
    <div className="container page-hero-content">
      <nav className="breadcrumbs hero-entrance hero-step-1" aria-label={locale === "mn" ? "Хуудасны зам" : "Breadcrumb"}><Link href={`/${locale}`}>{d.home}</Link><Icon name="chevronRight" size={13} />{breadcrumb && <><Link href={breadcrumb.href}>{breadcrumb.label}</Link><Icon name="chevronRight" size={13} /></>}<span aria-current="page">{label}</span></nav>
      <div className="page-hero-bottom"><div><Eyebrow light className="hero-entrance hero-step-2">{label}</Eyebrow><h1 className="display-1 preserve-lines hero-entrance hero-step-3" data-hero-title>{title}</h1></div><p className="hero-entrance hero-step-4" data-hero-intro>{intro}</p></div>
    </div>
  </section>;
}

export function AssetPlaceholder({ locale, type = "product", compact = false }: { locale: Locale; type?: "product" | "project" | "equipment"; compact?: boolean }) {
  const d = getCopy(locale);
  return <div className={`asset-placeholder asset-${type} ${compact ? "asset-compact" : ""}`}>
    <div className="blueprint" aria-hidden="true"><div /><div /><div /><div /></div>
    <Icon name={type === "project" ? "building" : type === "equipment" ? "factory" : "window"} size={compact ? 35 : 52} />
    <span>{type === "product" ? d.imageNeededShort : d.imageNeeded}</span>
  </div>;
}

export function CatalogSkeleton() { return <div className="catalog-skeleton" aria-busy="true"><div /><div /><div /></div>; }
