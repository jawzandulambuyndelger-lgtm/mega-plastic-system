import { company } from "@/lib/content";
import { getCopy, type Locale } from "@/lib/i18n";
import { Icon } from "./icon";

export function ContactMap({ locale }: { locale: Locale }) {
  const d = getCopy(locale);
  const query = encodeURIComponent(company.mapQuery);
  return <section className="contact-map-panel" aria-labelledby="contact-location-heading">
    <h2 id="contact-location-heading">{d.contact.location}</h2>
    <p className="contact-map-intro">{d.contact.locationIntro}</p>
    <div className="map-frame"><iframe title={d.mapTitle} src={`https://www.google.com/maps?q=${query}&hl=${locale === "mn" ? "mn" : "en"}&output=embed`} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" /></div>
    <a className="text-link" href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noopener noreferrer">{d.directions}<Icon name="arrowUpRight" size={18} /></a>
  </section>;
}
