"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./projects.module.css";

type ProjectCard = { id: string; project: string; image: string; name: string };

export function ProjectStack({ cards, label }: { cards: ProjectCard[]; label: string }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const stage = section.querySelector<HTMLElement>("[data-project-stage]")!;
    const elements = Array.from(section.querySelectorAll<HTMLElement>("[data-project-card]"));
    const desktop = window.matchMedia("(min-width: 768px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let enabled = false;
    let frame = 0;
    let start = 0;
    let step = 1;
    let stageWidth = 0;
    let cardWidth = 0;
    let gap = 32;
    let offset = 100;

    const update = () => {
      frame = 0;
      if (!enabled) return;
      const progress = Math.max(0, Math.min(elements.length - 1, (window.scrollY - start) / step));
      const current = Math.floor(progress);
      const fraction = progress - current;
      const eased = fraction * fraction * (3 - 2 * fraction);
      const anchor = (stageWidth - cardWidth) / 2;
      const entrance = stageWidth + gap;
      elements.forEach((element, index) => {
        let x: number;
        if (index <= current) x = anchor - (current - index + eased) * offset;
        else if (index === current + 1) x = entrance + (anchor - entrance) * eased;
        else x = entrance + (index - current - 1) * (cardWidth + gap);
        // The left:50% anchor matches the server-rendered first card exactly.
        element.style.transform = `translate3d(${(x - stageWidth / 2).toFixed(2)}px, -50%, 0)`;
      });
    };
    const schedule = () => { if (enabled && !frame) frame = requestAnimationFrame(update); };
    const measure = () => {
      enabled = desktop.matches && !reducedMotion.matches;
      section.dataset.stackMode = reducedMotion.matches ? "static" : desktop.matches ? "scroll" : "swipe";
      if (!enabled) {
        elements.forEach(element => element.style.removeProperty("transform"));
        return;
      }
      const css = getComputedStyle(section);
      const stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
      stageWidth = stage.clientWidth;
      cardWidth = elements[0]?.offsetWidth || 760;
      gap = parseFloat(css.getPropertyValue("--card-gap")) || 32;
      offset = parseFloat(css.getPropertyValue("--layer-offset")) || 100;
      start = section.getBoundingClientRect().top + window.scrollY - stickyTop;
      step = Math.max(1, (section.offsetHeight - stage.offsetHeight) / Math.max(1, elements.length - 1));
      schedule();
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(stage);
    if (elements[0]) resizeObserver.observe(elements[0]);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    desktop.addEventListener("change", measure);
    reducedMotion.addEventListener("change", measure);
    measure();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      desktop.removeEventListener("change", measure);
      reducedMotion.removeEventListener("change", measure);
    };
  }, []);

  return <section ref={sectionRef} className={styles.portfolio} style={{ "--project-steps": Math.max(1, cards.length - 1) } as CSSProperties} aria-label={label} data-projects-scroll>
    <div className={styles.stage} data-project-stage>
      <div className={styles.cards} tabIndex={0} role="group" aria-label={label} data-project-track>
        {cards.map((card, index) => <article key={card.id} className={styles.card} style={{ "--card-index": index, zIndex: index + 1 } as CSSProperties} aria-labelledby={`project-${card.id}`} data-project-card={card.id} data-project={card.project}>
          <div className={styles.photo} data-project-photo>
            <Image src={card.image} alt={card.name} fill sizes="(max-width: 767px) 320px, (max-width: 1199px) 620px, 760px" quality={85} loading={index === 0 ? "eager" : "lazy"} />
          </div>
          <h2 className={styles.name} id={`project-${card.id}`}>{card.name}</h2>
        </article>)}
      </div>
    </div>
    <noscript><style>{`
      .${styles.portfolio} { height: auto !important; }
      .${styles.stage} { position: static !important; height: auto !important; overflow: visible !important; }
      .${styles.cards} { display: grid !important; grid-template-columns: minmax(0, 1fr) !important; height: auto !important; padding: 40px !important; gap: 32px !important; overflow: visible !important; }
      .${styles.card} { position: relative !important; top: auto !important; left: auto !important; transform: none !important; width: min(100%, 760px) !important; height: auto !important; margin-inline: auto !important; }
    `}</style></noscript>
  </section>;
}
