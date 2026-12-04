"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { Icon } from "@/components/icon";
import type { Locale } from "@/lib/i18n";
import styles from "./projects.module.css";

type Project = {
  id: string;
  name: string;
  photos: string[];
  client?: string;
  year?: string | number;
};
type Gesture = { id: number; x: number; y: number; step: number; progress: number; project: number; dragging: boolean; target: HTMLDivElement; cleanup: () => void };

function releaseGesture(pointer: Gesture | null) {
  if (!pointer) return;
  pointer.cleanup();
  try {
    if (pointer.target.hasPointerCapture(pointer.id)) pointer.target.releasePointerCapture(pointer.id);
  } catch {
    // The browser may already have released or cancelled this pointer.
  }
}

function circularOffset(index: number, active: number, count: number) {
  const offset = (index - active + count) % count;
  return offset > count / 2 ? offset - count : offset;
}

function position(offset: number) {
  if (offset === 0) return "active";
  if (offset === -1) return "previous";
  if (offset === 1) return "next";
  if (offset === -2) return "before";
  if (offset === 2) return "after";
  return "hidden";
}

// Interpolate the existing 3D positions without changing their resting layout.
function motionStyle(offset: number): CSSProperties {
  const distance = Math.min(Math.abs(offset), 3);
  const near = Math.max(0, 1 - Math.abs(distance - 1));
  const far = Math.max(0, 1 - Math.abs(distance - 2));
  const outer = Math.max(0, distance - 2);
  const side = Math.sign(offset);
  return {
    "--drag-center": Math.max(0, 1 - distance),
    "--drag-near": near,
    "--drag-far": far,
    "--drag-outer": outer,
    "--drag-side": side,
    "--drag-near-x": side * near,
    "--drag-far-x": side * (far + outer),
    visibility: distance < 3 ? "visible" : "hidden",
  } as CSSProperties;
}

export function ProjectCarousel({ cards, locale, label }: { cards: Project[]; locale: Locale; label: string }) {
  const [selection, setSelection] = useState({ project: 0, photo: 0 });
  const [dragProgress, setDragProgress] = useState<number | null>(null);
  const portfolio = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const suppressClick = useRef(false);
  const titleId = useId();
  useEffect(() => () => {
    const pointer = gesture.current;
    gesture.current = null;
    releaseGesture(pointer);
  }, []);
  const current = cards[selection.project];
  const count = cards.length;
  const progress = dragProgress ?? 0;
  const following = dragProgress !== null;
  useEffect(() => {
    const element = portfolio.current;
    if (!element || count < 2) return;
    const wheel = { distance: 0, direction: 0, lastEvent: 0, lastChange: -Infinity };
    const onWheel = (event: WheelEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || gesture.current) return;
      const delta = event.shiftKey
        ? (Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY)
        : event.deltaX;
      // Vertical page scrolling stays native; horizontal scrolling controls the projects.
      if (!delta || (!event.shiftKey && Math.abs(event.deltaX) <= Math.abs(event.deltaY))) return;
      if (event.cancelable) event.preventDefault();
      const now = performance.now();
      const direction = Math.sign(delta);
      if (now - wheel.lastEvent > 180 || direction !== wheel.direction) {
        wheel.distance = 0;
        wheel.lastChange = -Infinity;
      }
      wheel.direction = direction;
      wheel.lastEvent = now;
      // Keep trackpad momentum from skipping through several projects at once.
      if (now - wheel.lastChange < 550) { wheel.distance = 0; return; }
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientWidth : 1;
      wheel.distance += delta * unit;
      if (Math.abs(wheel.distance) < 32) return;
      wheel.distance = 0;
      wheel.lastChange = now;
      setSelection(previous => ({ project: (previous.project + direction + count) % count, photo: 0 }));
    };
    // React's delegated wheel listener is passive, so use a local non-passive listener.
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, [count]);
  const text = locale === "mn"
    ? { previous: "Өмнөх төсөл", next: "Дараагийн төсөл", images: "Төслийн зургууд", photo: "Зураг", controls: "Төслийн удирдлага", slide: "Төсөл", keyboard: "Төслийн зургууд. Зүүн, баруун суман товчоор удирдана." }
    : { previous: "Previous project", next: "Next project", images: "Project photographs", photo: "Photo", controls: "Project controls", slide: "Project", keyboard: "Project photographs. Use the left and right arrow keys." };

  const resetGesture = () => {
    const pointer = gesture.current;
    gesture.current = null;
    setDragProgress(null);
    releaseGesture(pointer);
  };
  const move = (direction: number) => {
    resetGesture();
    if (count < 2) return;
    setSelection(previous => ({ project: (previous.project + direction + count) % count, photo: 0 }));
  };
  const getStep = () => {
    const active = viewport.current?.querySelector('[data-slide-position="active"]')?.getBoundingClientRect();
    const next = viewport.current?.querySelector('[data-slide-position="next"]')?.getBoundingClientRect();
    return Math.max(80, active && next ? Math.abs(next.x + next.width / 2 - active.x - active.width / 2) : (viewport.current?.clientWidth ?? 800) * .25);
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    // Keep focus available when leaving a project with photograph choices.
    if ((event.target as Element).closest("[data-project-photo-controls]")) viewport.current?.focus({ preventScroll: true });
    move(event.key === "ArrowRight" ? 1 : -1);
  };
  const startGesture = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (count < 2 || gesture.current || !event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
    if ((event.target as Element).closest("button, input, select, textarea, [contenteditable='true']")) return;
    suppressClick.current = false;
    const onUp = (pointer: PointerEvent) => endGesture(pointer);
    const onCancel = (pointer: PointerEvent) => endGesture(pointer, true);
    const onBlur = () => resetGesture();
    const onVisibilityChange = () => { if (document.visibilityState === "hidden") resetGesture(); };
    const cleanup = () => {
      window.removeEventListener("pointermove", updateGesture, true);
      window.removeEventListener("pointerup", onUp, true);
      window.removeEventListener("pointercancel", onCancel, true);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, step: getStep(), progress: 0, project: selection.project, dragging: false, target: event.currentTarget, cleanup };
    // Track from pointerdown, including a fast first move outside the element.
    window.addEventListener("pointermove", updateGesture, { capture: true, passive: false });
    window.addEventListener("pointerup", onUp, true);
    window.addEventListener("pointercancel", onCancel, true);
    window.addEventListener("blur", onBlur);
    document.addEventListener("visibilitychange", onVisibilityChange);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Window listeners remain active if capture is unavailable or later lost.
    }
  };
  const updateDragPosition = (start: Gesture, x: number) => {
    const travel = start.progress + (start.x - x) / start.step;
    const nearest = Math.round(travel);
    const project = ((start.project + nearest) % count + count) % count;
    setSelection(previous => previous.project === project ? previous : { project, photo: 0 });
    setDragProgress(travel - nearest);
  };
  const updateGesture = (event: PointerEvent) => {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    if (event.pointerType === "mouse" && !(event.buttons & 1)) { resetGesture(); return; }
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!start.dragging) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
      // Leave vertical gestures to the page and preserve ordinary taps/clicks.
      if (event.pointerType !== "mouse") {
        if (Math.abs(dy) > Math.abs(dx) * 1.25) { resetGesture(); return; }
        if (Math.abs(dx) <= Math.abs(dy) * 1.25) return;
      }
      if (Math.abs(dx) < 8) return;
      start.dragging = true;
      suppressClick.current = true;
      start.target.focus({ preventScroll: true });
    }
    if (event.cancelable) event.preventDefault();
    updateDragPosition(start, event.clientX);
  };
  const endGesture = (event: PointerEvent, cancelled = false) => {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const horizontal = Math.abs(dx) >= 8 && (event.pointerType === "mouse" || Math.abs(dx) > Math.abs(dy) * 1.25);
    if (!cancelled && (start.dragging || horizontal)) {
      suppressClick.current = true;
      updateDragPosition(start, event.clientX);
    }
    resetGesture();
  };

  if (!current) return null;

  return <section ref={portfolio} className={styles.portfolio} aria-label={label} aria-roledescription="carousel" onKeyDown={handleKeyDown} data-project-carousel data-active-index={selection.project} data-following={following}>
    <div ref={viewport} className={styles.viewport} role="group" tabIndex={0} aria-label={text.keyboard} aria-keyshortcuts="ArrowLeft ArrowRight" data-project-viewport data-dragging={dragProgress !== null} data-following={following}
      onPointerDown={startGesture}
      onDragStart={event => event.preventDefault()} onClickCapture={event => { if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; } }}>
      {cards.map((card, index) => {
        const offset = circularOffset(index, selection.project, count);
        const active = offset === 0;
        const photo = active ? selection.photo : 0;
        return <figure key={card.id} className={styles.slide} style={{ zIndex: count - Math.round(Math.abs(offset - progress)), ...(following ? motionStyle(offset - progress) : {}) }} role="group" aria-roledescription={text.slide} aria-label={`${index + 1} / ${count}: ${card.name}`} aria-hidden={!active}
          data-project-slide={card.id} data-slide-position={position(offset)} data-project={card.id}>
          {card.photos.map((image, photoIndex) => <div key={image} className={styles.photo} data-project-photo data-active-photo={photoIndex === photo} aria-hidden={photoIndex !== photo}>
            <Image src={image} alt={card.name} fill sizes="(max-width:767px) 82vw,(max-width:1199px) 65vw,760px" quality={85} loading={Math.abs(offset) <= 2 ? "eager" : "lazy"} draggable={false}/>
          </div>)}
        </figure>;
      })}
    </div>
    <div className={styles.details}>
      <div className={styles.photoChoices} data-project-photo-controls>
        {current.photos.length > 1 && <div role="group" aria-label={`${current.name} — ${text.images}`}>
          {current.photos.map((photo, index) => <button key={photo} type="button" className={styles.photoChoice} aria-label={`${text.photo} ${index + 1}`} aria-pressed={selection.photo === index} data-project-photo-choice={index}
            onClick={() => setSelection(previous => ({ ...previous, photo: index }))}><span aria-hidden="true"/></button>)}
        </div>}
      </div>
      <div className={styles.information} aria-live="polite" aria-atomic="true">
        <div className={styles.captionSize} aria-hidden="true">
          <span className={styles.name}>{current.name}</span>
          {(current.client || current.year != null) && <span className={styles.metadata}>{current.client}{current.client && current.year != null && " · "}{current.year}</span>}
        </div>
        {cards.map((card, index) => {
          const offset = circularOffset(index, selection.project, count) - progress;
          const active = index === selection.project;
          return <div key={card.id} className={styles.caption} aria-hidden={!active} data-project-caption={card.id} style={{ ...motionStyle(offset), "--caption-opacity": Math.max(0, 1 - Math.abs(offset) * 2) } as CSSProperties}>
            <h2 className={styles.name} id={active ? titleId : undefined} data-project-name={active ? "" : undefined}>{card.name}</h2>
            {(card.client || card.year != null) && <p className={styles.metadata} data-project-metadata={active ? "" : undefined}>
              {card.client && <span>{card.client}</span>}{card.client && card.year != null && <span aria-hidden="true">·</span>}{card.year != null && <span>{card.year}</span>}
            </p>}
          </div>;
        })}
      </div>
      <div className={styles.controls} role="group" aria-label={text.controls}>
        <button type="button" className={styles.arrow} aria-label={text.previous} disabled={count < 2} onClick={() => move(-1)} data-project-prev><Icon name="chevronLeft" size={24}/></button>
        <p className={styles.counter} aria-label={`${selection.project + 1} / ${count}`} style={{ "--counter-shift": `${-progress * 24}px`, "--counter-opacity": Math.max(0, 1 - Math.abs(progress) * 2) } as CSSProperties}><span data-project-current>{String(selection.project + 1).padStart(2, "0")}</span><span className={styles.separator} aria-hidden="true">/</span><span data-project-total>{String(count).padStart(2, "0")}</span></p>
        <button type="button" className={styles.arrow} aria-label={text.next} disabled={count < 2} onClick={() => move(1)} data-project-next><Icon name="chevronRight" size={24}/></button>
      </div>
    </div>
  </section>;
}
