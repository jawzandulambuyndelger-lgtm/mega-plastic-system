import { getCopy, tx } from "@/lib/i18n";
import { company } from "@/lib/content";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { ContactMap } from "@/components/contact-map";
import { PageHero, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { Icon } from "@/components/icon";
import { SocialLinks } from "@/components/footer";

export async function generateMetadata({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params); const d = getCopy(locale);
  return pageMetadata(locale, "/contact", d.nav.contact, d.contact.intro, "/images/heroes/contact.webp");
}

export default async function ContactPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params); const d = getCopy(locale);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`;
  return <>
    <PageHero locale={locale} label={d.contact.label} title={d.contact.title} intro={d.contact.intro} image={{ src: "/images/heroes/contact.webp", alt: d.contactHeroPhoto }} />
    <section className="section"><div className="container contact-grid">
      <Reveal className="contact-details">
        <Eyebrow>{tx(company.name, locale)}</Eyebrow>
        <div className="contact-detail"><span className="contact-icon"><Icon name="phone" size={25} /></span><div><h2>{d.phone}</h2>{company.phones.map(phone => <a className="contact-phone" href={phone.href} key={phone.href}>{phone.label}<Icon name="arrowUpRight" size={19} /></a>)}</div></div>
        <div className="contact-detail"><span className="contact-icon"><Icon name="mail" size={25} /></span><div><h2>{d.email}</h2><a className="contact-email" href={`mailto:${company.email}`}>{company.email}<Icon name="arrowUpRight" size={17} /></a></div></div>
        <div className="contact-detail"><span className="contact-icon"><Icon name="pin" size={25} /></span><div><h2>{d.address}</h2><p>{tx(company.address, locale)}</p><a className="text-link" href={mapUrl} target="_blank" rel="noopener noreferrer">{d.directions}<Icon name="arrowUpRight" size={18} /></a></div></div>
        <div className="contact-social"><SocialLinks locale={locale} /></div>
        <a className="direct-email" href={`mailto:${company.email}?subject=${encodeURIComponent(d.contact.emailDirect)}`}><Icon name="mail" size={21} />{d.contact.emailDirect}<Icon name="arrowUpRight" size={18} /></a>
      </Reveal>
      <Reveal delay={100} className="contact-location"><ContactMap locale={locale} /></Reveal>
    </div></section>
  </>;
}
