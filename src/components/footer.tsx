import Link from "next/link";
import { company, productCategories } from "@/lib/content";
import { getCopy, tx, type Locale } from "@/lib/i18n";
import { Icon } from "./icon";
import { Reveal } from "./reveal";
import { BrandLogo } from "./brand-logo";

export function SocialLinks({ locale }: { locale: Locale }) {
  const d = getCopy(locale);
  return <div className="social-links" aria-label={d.social}><a href={company.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Icon name="facebook" size={19} /></a><a href={company.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Icon name="instagram" size={20} /></a></div>;
}

export function Footer({ locale }: { locale: Locale }) {
  const d = getCopy(locale);
  return <footer className="footer"><div className="container">
    <Reveal className="footer-grid">
      <div className="footer-brand"><Link href={`/${locale}`} aria-label={`MEGAPLASTIC SYSTEMS — ${d.home}`}><BrandLogo light /></Link><p>{d.footerText}</p><SocialLinks locale={locale} /></div>
      <div><h2>{d.navigation}</h2><ul>{(["about", "projects", "products", "technology", "contact"] as const).map(key => <li key={key}><Link href={`/${locale}/${key}`}>{d.nav[key]}</Link></li>)}</ul></div>
      <div><h2>{d.solutions}</h2><ul>{productCategories.map(category => <li key={category.id}><Link href={`/${locale}/products?category=${category.id}`}>{tx(category.name, locale)}</Link></li>)}</ul><p className="footer-systems">REHAU · ALURON · ALUTECH</p></div>
      <div className="footer-contact"><h2>{d.nav.contact}</h2>{company.phones.map(phone => <a key={phone.href} className="footer-phone" href={phone.href}>{phone.label}</a>)}<a href={`mailto:${company.email}`}>{company.email}</a><p>{tx(company.address, locale)}</p></div>
    </Reveal>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} {tx(company.name, locale)}. {d.copyright}</p><span>{d.footerTag}</span></div>
  </div></footer>;
}
