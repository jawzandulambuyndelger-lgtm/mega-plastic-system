import Image from "next/image";
import { getCopy, type Locale } from "@/lib/i18n";
import { ButtonLink } from "./ui";
import { BrandStrip } from "./brand-strip";

export function HomeHero({ locale }: { locale: Locale }) {
  const d = getCopy(locale);
  return <>
    <section className="home-hero" aria-labelledby="home-hero-heading">
      <div className="home-hero-photo"><Image src="/images/home/glass-facade-hero.webp" alt={d.hero.photoNote} fill sizes="(max-width: 1090px) 1600px, 100vw" priority fetchPriority="high" quality={85} /></div>
      <div className="home-hero-shade" aria-hidden="true" />
      <div className="home-hero-glow hero-glow" aria-hidden="true" />
      <div className="container home-hero-content">
        <p className="home-hero-kicker home-hero-entrance home-hero-step-1">{d.hero.label}</p>
        <h1 id="home-hero-heading" className="home-hero-heading home-hero-entrance home-hero-step-2">{d.hero.title1}<br /><span>{d.hero.title2}</span></h1>
        <p className="home-hero-intro home-hero-entrance home-hero-step-3">{d.hero.intro}</p>
        <div className="home-hero-buttons home-hero-entrance home-hero-step-4"><ButtonLink href={`/${locale}/products`} icon="arrow">{d.viewProducts}</ButtonLink><ButtonLink href={`/${locale}/projects`} variant="outline" icon="arrow">{d.viewProjects}</ButtonLink></div>
      </div>
    </section>
    <BrandStrip locale={locale} />
  </>;
}
