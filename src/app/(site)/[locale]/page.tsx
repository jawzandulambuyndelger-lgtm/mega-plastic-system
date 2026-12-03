import { getCopy } from "@/lib/i18n";
import { resolveLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { HomeHero } from "@/components/home-hero";

export async function generateMetadata({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const d = getCopy(locale);
  return pageMetadata(locale, "", locale === "mn" ? "Цонх, хаалга, фасадны цогц шийдэл" : "Windows, doors & facade solutions", d.hero.intro, "/images/home/glass-facade-hero.webp");
}

export default async function HomePage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  return <HomeHero locale={locale} />;
}
