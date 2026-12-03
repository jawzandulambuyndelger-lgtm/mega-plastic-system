import Image from "next/image";
import { getCopy, tx } from "@/lib/i18n";
import { technologyContent as technology } from "@/lib/technology-content";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { Eyebrow, PageHero, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { CountUp } from "@/components/count-up";
import styles from "./technology.module.css";

export async function generateMetadata({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params); const d = getCopy(locale);
  return pageMetadata(locale, "/technology", d.nav.technology, tx(technology.hero.intro,locale), technology.hero.image);
}

export default async function TechnologyPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params); const d = getCopy(locale);
  const equipment = [technology.cnc.graf,technology.cnc.fom] as const;
  return <>
    <PageHero locale={locale} label={d.technology.label} title={tx(technology.hero.title,locale)} intro={tx(technology.hero.intro,locale)} image={{src:technology.hero.image,alt:d.technologyHeroPhoto,position:"72% center"}}/>
    <section className={styles.capacitySection} data-technology-section="capacity"><div className={`container ${styles.capacityGrid}`}>{technology.capacity.map((item,index)=><Reveal delay={index*100} key={item.value} className={styles.capacity}><span className={styles.capacityValue}><CountUp value={item.value} delay={index*120}/><span className={styles.capacityUnit}>{tx(item.unit,locale)}</span></span><p>{tx(item.label,locale)}</p></Reveal>)}</div></section>
    <section className={styles.section} id="cnc-production" data-technology-section="cnc"><div className="container">
      <SectionHeading label={tx(technology.cnc.label,locale)} title={tx(technology.cnc.title,locale)}/>
      <div className={styles.cncBlocks}>{equipment.map((item,index)=><Reveal key={item.name} className={`${styles.cncBlock}${index?` ${styles.reversed}`:""}`}>
        <div className={styles.cncPhoto}><Image src={item.image} alt={item.name} fill sizes="(max-width:760px) 90vw,45vw" quality={85}/></div>
        <div className={styles.cncCopy}><Eyebrow>{tx(technology.cnc.label,locale)}</Eyebrow><h3>{item.name}</h3>{item.paragraphs.map((paragraph,i)=><p key={i}>{tx(paragraph,locale)}</p>)}</div>
      </Reveal>)}</div>
    </div></section>
    <section className={`${styles.section} ${styles.metalSection}`} data-technology-section="metal"><div className="container">
      <SectionHeading light label={tx(technology.metal.label,locale)} title={tx(technology.metal.title,locale)}/>
      <div className={styles.metalGrid}><Reveal><p className={styles.metalBody}>{tx(technology.metal.body,locale)}</p><div className={styles.output}><span>{tx(technology.metal.capacity,locale)}</span><p>{technology.metal.equipment}</p></div></Reveal><Reveal delay={120}><ol className={styles.metalSteps}>{technology.metal.steps.map((step,index)=><li key={step.en}><span>0{index+1}</span>{tx(step,locale)}</li>)}</ol></Reveal></div>
    </div></section>
    <section className={styles.section} data-technology-section="brands"><div className="container">
      <SectionHeading label={tx(technology.brands.label,locale)} title={tx(technology.brands.title,locale)}/>
      <div className={styles.brands}>{technology.brands.items.map((item,index)=><Reveal key={item.name} delay={index%3*70}><article className={styles.brandCard} data-technology-brand={item.name}><div className={`${styles.brandLogo}${"dark" in item&&item.dark?` ${styles.darkLogo}`:""}`}>{item.logo?<Image src={item.logo} alt={item.name} width={190} height={90}/>:<span>{item.name}</span>}</div><h3>{item.name}</h3><p>{tx(item.purpose,locale)}</p></article></Reveal>)}</div>
    </div></section>
  </>;
}
