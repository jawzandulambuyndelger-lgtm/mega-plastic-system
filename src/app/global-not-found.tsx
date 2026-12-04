import type { Metadata } from "next";
import { headers } from "next/headers";
import { getCopy, isLocale } from "@/lib/i18n";
import { montserrat } from "@/lib/font";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ButtonLink } from "@/components/ui";
import "./globals.css";
import "./readability.css";

async function getLocale() {
  const value = (await headers()).get("x-megaplastic-locale") || "mn";
  return isLocale(value) ? value : "mn";
}

export async function generateMetadata(): Promise<Metadata> {
  const d = getCopy(await getLocale());
  return { title: `${d.notFound.title} | MEGAPLASTIC SYSTEMS`, robots: { index: false, follow: true }, icons: { icon: "/favicon.png" } };
}

export default async function GlobalNotFound() {
  const locale = await getLocale(); const d = getCopy(locale);
  return <html lang={locale} className={montserrat.variable}><body><Header locale={locale} /><main id="main" tabIndex={-1}><section className="empty-page container"><span className="empty-code">404</span><h1>{d.notFound.title}</h1><p>{d.notFound.body}</p><ButtonLink href={`/${locale}`}>{d.notFound.action}</ButtonLink></section></main><Footer locale={locale} /></body></html>;
}
