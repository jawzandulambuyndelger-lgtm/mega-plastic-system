"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { getCopy } from "@/lib/i18n";
import { Icon } from "@/components/icon";

export default function NotFound() {
  const pathname = usePathname(); const locale = /^\/en(?:\/|$)/.test(pathname) ? "en" : "mn"; const d = getCopy(locale);
  return <section className="empty-page container"><span className="empty-code">404</span><h1>{d.notFound.title}</h1><p>{d.notFound.body}</p><Link className="button button-blue" href={`/${locale}`}>{d.notFound.action}<Icon name="arrow" size={18} /></Link></section>;
}
