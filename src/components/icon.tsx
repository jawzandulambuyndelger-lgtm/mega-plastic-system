import type { SVGProps } from "react";

const paths: Record<string, React.ReactNode> = {
  arrow: <><path d="M4 12h16M14 6l6 6-6 6" /></>,
  arrowUpRight: <><path d="M5 19 19 5M5 5h14v14" /></>,
  chevronLeft: <path d="m14 5-7 7 7 7" />,
  chevronRight: <path d="m9 5 7 7-7 7" />,
  chevronDown: <path d="m5 9 7 7 7-7" />,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  window: <><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M12 3v18M4 12h16M9 8v2M15 14v2" /></>,
  door: <><path d="M5 21V3h14v18M3 21h18M8 21V6h8v15M13 13v2" /></>,
  layers: <><path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5" /></>,
  building: <><path d="M4 21V7l10-4v18M14 10h6v11M2 21h20M8 8v1M8 12v1M8 16v1M11 7v1M11 11v1M11 15v1M17 13v1M17 17v1" /></>,
  factory: <><path d="M3 21V10l6 3V8l6 3V4h4l2 17H3ZM7 17h1M12 17h1M17 17h1" /></>,
  ruler: <><path d="m3 16 13-13 5 5L8 21l-5-5ZM8 11l2 2M11 8l2 2M14 5l2 2M5 14l2 2" /></>,
  tools: <><path d="m14 6 4-4a6 6 0 0 1-7 8L3 18a2 2 0 0 0 3 3l8-8a6 6 0 0 0 8-7l-4 4-4-4Z" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4M17 3v4M3 11h18M7 15h2M13 15h2M7 18h2" /></>,
  people: <><circle cx="9" cy="7" r="3" /><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6M18 13a5 5 0 0 1 3 5v3" /></>,
  shield: <><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z" /><path d="m8 12 3 3 5-6" /></>,
  phone: <path d="m7 3 3 5-3 3a15 15 0 0 0 6 6l3-3 5 3c1 1-1 5-3 5C10 22 2 14 2 6c0-2 4-4 5-3Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></>,
  pin: <><path d="M19 10c0 6-7 12-7 12S5 16 5 10a7 7 0 0 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
  facebook: <path d="M14 22V12h4l1-4h-5V6c0-1 .5-2 2-2h3V1h-3c-4 0-6 2-6 6v1H7v4h3v10" />,
  check: <path d="m5 12 4 4L19 6" />,
  search: <><circle cx="10" cy="10" r="6" /><path d="m15 15 6 6" /></>,
  expand: <path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7h.01" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
};

export function Icon({ name, size = 22, ...props }: SVGProps<SVGSVGElement> & { name: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name] || paths.window}</svg>;
}
