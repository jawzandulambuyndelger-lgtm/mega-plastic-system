"use client";

import { useParams } from "next/navigation";
import { getCopy } from "@/lib/i18n";
import { Icon } from "@/components/icon";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const params = useParams(); const d = getCopy(params.locale === "en" ? "en" : "mn");
  return <section className="empty-page container"><Icon name="info" size={48} /><h1>{d.error.title}</h1><p>{d.error.body}</p><button className="button button-blue" onClick={reset}>{d.error.action}<Icon name="arrow" size={18} /></button></section>;
}
