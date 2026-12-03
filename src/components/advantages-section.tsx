import { advantages } from "@/lib/content";
import { getCopy, tx, type Locale } from "@/lib/i18n";
import { SectionHeading } from "./ui";
import { Reveal } from "./reveal";
import { Icon } from "./icon";

export function AdvantagesSection({ locale }: { locale: Locale }) {
  const d = getCopy(locale);
  return <section className="section section-muted why-section"><div className="container">
    <SectionHeading label={d.why.label} title={d.why.title} body={d.why.body} />
    <div className="advantage-grid">{advantages.map((advantage, index) => <Reveal key={advantage.icon} delay={index % 3 * 65}><div className="advantage-card"><span className="feature-icon"><Icon name={advantage.icon} size={29} /></span><h3>{tx(advantage.title, locale)}</h3><p>{tx(advantage.text, locale)}</p></div></Reveal>)}</div>
  </div></section>;
}
