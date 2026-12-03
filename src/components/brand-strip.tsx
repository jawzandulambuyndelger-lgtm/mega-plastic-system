"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { partnerBrands } from "@/lib/brands";
import { getCopy, type Locale } from "@/lib/i18n";
import { Icon } from "./icon";

export function BrandStrip({ locale }: { locale: Locale }) {
  const d = getCopy(locale);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    section.classList.add("brand-motion-ready");
    if (!window.IntersectionObserver) {
      section.classList.add("brand-in-view");
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      section.classList.toggle("brand-in-view", entry.isIntersecting);
    }, { rootMargin: "80px" });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return <section ref={sectionRef} className="home-systems brand-strip" aria-labelledby="home-brands-heading">
    <div className="container home-systems-panel">
      <div className="home-systems-header">
        <h2 id="home-brands-heading" className="home-systems-heading">{d.hero.systemsLabel}</h2>
        <div className="home-systems-actions">
          <Link href={`/${locale}/technology`} className="home-systems-link" aria-label={d.nav.technology}><Icon name="arrowUpRight" size={21} /></Link>
        </div>
      </div>
      <div className="brand-marquee" role="group" aria-label={d.brandStrip.logos} tabIndex={0}>
        <div className="brand-track">
          {[false, true].map(duplicate => <ul role="list" className={`brand-logo-group${duplicate ? " brand-logo-group-copy" : ""}`} aria-hidden={duplicate ? true : undefined} key={String(duplicate)}>
            {partnerBrands.map(brand => <li className={`brand-item brand-item-${brand.id}`} key={brand.id}>
              <div className={`brand-logo-surface${brand.surface === "dark" ? " brand-logo-surface-dark" : ""}`}><Image src={brand.image} alt={duplicate ? "" : brand.name} width={brand.width} height={brand.height} loading="eager" unoptimized /></div>
              <span className="brand-type">{d.brandStrip[brand.type]}</span>
            </li>)}
          </ul>)}
        </div>
      </div>
    </div>
  </section>;
}
