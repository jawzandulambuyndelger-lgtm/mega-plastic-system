import { getCopy } from "@/lib/i18n";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { PageHero, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { AdvantagesSection } from "@/components/advantages-section";

export async function generateMetadata({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params); const d = getCopy(locale);
  return pageMetadata(locale, "/about", d.nav.about, d.intro.body, "/images/about/glass-entrance-hero.webp");
}

export default async function AboutPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params); const d = getCopy(locale);
  return <>
    <PageHero locale={locale} label={d.about.label} title={d.about.title} intro={d.about.intro} image={{ src: "/images/about/glass-entrance-hero.webp", alt: d.aboutHeroPhoto }} />
    <section className="section"><div className="container about-overview"><Reveal className="about-year"><Eyebrow>{d.intro.since}</Eyebrow><span>2013</span><div className="year-rule" /></Reveal><Reveal delay={90}><Eyebrow>{d.overview}</Eyebrow><h2 className="display-2">{d.about.history}</h2><p className="lead">{d.about.historyBody}</p><p className="body-copy">{d.intro.body2}</p></Reveal></div></section>
    <AdvantagesSection locale={locale} />
  </>;
}
