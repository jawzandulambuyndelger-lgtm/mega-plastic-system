"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getCopy, type Locale } from "@/lib/i18n";
import { Icon } from "./icon";
import { BrandLogo } from "./brand-logo";

const links = ["home", "about", "projects", "products", "technology", "contact"] as const;

function scrollToPageStart(focusMain = true) {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  if (focusMain) document.getElementById("main")?.focus({ preventScroll: true });
}

export function Header({ locale }: { locale: Locale }) {
  const d = getCopy(locale);
  const pathname = usePathname();
  const isHome = pathname === `/${locale}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const mounted = useRef(false);

  useLayoutEffect(() => {
    // New routes and history traversal consistently begin at the hero.
    // The initial document keeps its normal keyboard focus order.
    scrollToPageStart(mounted.current);
    mounted.current = true;
  }, [pathname]);

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    const onHistoryNavigation = () => scrollToPageStart();
    window.addEventListener("popstate", onHistoryNavigation);
    return () => {
      window.history.scrollRestoration = previousRestoration;
      window.removeEventListener("popstate", onHistoryNavigation);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1091px)");
    const onResize = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => document.querySelector<HTMLAnchorElement>(".mobile-nav a")?.focus({ preventScroll: true }));
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus({ preventScroll: true }); }
      if (event.key === "Tab") {
        const items = Array.from(document.querySelectorAll<HTMLElement>(".header a, .header button")).filter(item => item.offsetParent !== null);
        const first = items[0]; const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { cancelAnimationFrame(frame); document.body.style.overflow = previous; document.removeEventListener("keydown", onKey); };
  }, [open]);

  const navHref = (key: string) => `/${locale}${key === "home" ? "" : `/${key}`}`;
  const isActive = (key: string) => key === "home" ? pathname === `/${locale}` : pathname.startsWith(navHref(key));
  const navigate = (href: string) => {
    setOpen(false);
    if (href === pathname) {
      // A repeated click on the active page does not change usePathname().
      scrollToPageStart();
    }
  };

  return <>
    <a className="skip-link" href="#main">{d.skip}</a>
    <header className={`header ${isHome ? "header-home" : ""} ${open ? "header-menu-open" : ""} ${scrolled ? "header-scrolled" : ""}`}>
      <div className="header-inner container">
        <Link href={`/${locale}`} scroll={false} className="brand" onNavigate={() => navigate(`/${locale}`)} aria-label={`MEGAPLASTIC SYSTEMS — ${d.home}`}>
          <BrandLogo light priority />
        </Link>
        <nav className="desktop-nav" aria-label={d.navigation}>
          {links.map(key => <Link key={key} href={navHref(key)} scroll={false} onNavigate={() => navigate(navHref(key))} aria-current={isActive(key) ? "page" : undefined} className={`nav-link ${isActive(key) ? "active" : ""}`}>{d.nav[key]}</Link>)}
        </nav>
        <div className="header-actions">
          <button ref={toggle} className="menu-toggle" aria-label={open ? d.closeMenu : d.openMenu} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} size={25} /></button>
        </div>
      </div>
      <div id="mobile-menu" className={`mobile-menu ${open ? "mobile-menu-open" : ""}`} inert={!open} aria-hidden={!open}>
        <nav className="container mobile-nav" aria-label={d.navigation}>
          {links.map((key, index) => <Link key={key} href={navHref(key)} scroll={false} onNavigate={() => navigate(navHref(key))} aria-current={isActive(key) ? "page" : undefined}><span className="nav-number">0{index + 1}</span>{d.nav[key]}<Icon name="arrowUpRight" size={22} /></Link>)}
        </nav>
      </div>
    </header>
  </>;
}
