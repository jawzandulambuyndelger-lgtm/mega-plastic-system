import { montserrat } from "@/lib/font";
import "@/app/globals.css";

export default function EntryLayout({ children }: { children: React.ReactNode }) {
  return <html lang="mn" className={montserrat.variable}><body>{children}</body></html>;
}
