import Image from "next/image";
import Link from "next/link";
import { getCopy, tx } from "@/lib/i18n";
import { projectsHero, showcaseProjects } from "@/lib/project-showcase";
import { Icon } from "@/components/icon";
import { Eyebrow } from "@/components/ui";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { ProjectStack } from "./project-stack";
import styles from "./projects.module.css";

export async function generateMetadata({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "/projects", getCopy(locale).nav.projects, tx(projectsHero.intro, locale), projectsHero.image);
}

export default async function ProjectsPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const d = getCopy(locale);
  // Both supplied Khan Tugul photographs remain separate, without inventing a second project.
  const cards = showcaseProjects.flatMap(project => project.photos.map((image, index) => ({
    id: `${project.id}-${index}`,
    project: project.id,
    image,
    name: tx(project.name, locale),
  })));

  return <div className={styles.page}>
    <section className={styles.hero} aria-labelledby="projects-heading" data-projects-hero>
      <div className={styles.heroPhoto} aria-hidden="true">
        <Image src={projectsHero.image} alt="" className="hero-image-reveal" fill sizes="100vw" quality={85} priority />
      </div>
      <div className={styles.heroShade} aria-hidden="true" />
      <div className="hero-ambient-glow" aria-hidden="true" />
      <div className={styles.heroContent}>
        <nav className={`${styles.breadcrumbs} hero-entrance hero-step-1`} aria-label={locale === "mn" ? "Хуудасны зам" : "Breadcrumb"}>
          <Link href={`/${locale}`}>{d.home}</Link>
          <Icon name="chevronRight" size={13} />
          <span aria-current="page">{d.nav.projects}</span>
        </nav>
        <div className={styles.heroBottom}>
          <div className={styles.heroHeading}><Eyebrow light className="hero-entrance hero-step-2">{d.nav.projects}</Eyebrow><h1 className={`${styles.heroTitle} hero-entrance hero-step-3`} id="projects-heading" data-hero-title>{tx(projectsHero.title, locale)}</h1></div>
          <p className={`${styles.heroIntro} hero-entrance hero-step-4`} data-projects-intro data-hero-intro>{tx(projectsHero.intro, locale)}</p>
        </div>
      </div>
    </section>
    <ProjectStack cards={cards} label={d.nav.projects} />
  </div>;
}
