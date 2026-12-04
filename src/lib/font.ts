import { Montserrat } from "next/font/google";

// Next.js self-hosts the variable font; Cyrillic Extended covers Mongolian Ө/Ү.
export const montserrat = Montserrat({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  variable: "--font-montserrat",
  display: "swap",
});
