"use client";

import { useEffect, useRef } from "react";
import styles from "./count-up.module.css";

export function CountUp({ value, delay = 0 }: { value: string; delay?: number }) {
  const container = useRef<HTMLSpanElement>(null);
  const display = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = container.current;
    const number = display.current;
    const target = Number(value.replaceAll(",", ""));
    if (!element || !number || !Number.isFinite(target)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const formatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
    let frame = 0;
    let started = false;
    let observer: IntersectionObserver | undefined;

    const finish = () => {
      cancelAnimationFrame(frame);
      number.textContent = value;
      element.dataset.countState = "complete";
    };
    const animate = () => {
      if (started) return;
      started = true;
      element.dataset.countState = "running";
      number.textContent = "0";
      let start: number | undefined;
      const tick = (time: number) => {
        if (motion.matches) return finish();
        start ??= time + delay;
        const progress = Math.min(1, Math.max(0, (time - start) / 1400));
        number.textContent = formatter.format(Math.round(target * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
        else finish();
      };
      frame = requestAnimationFrame(tick);
    };
    if (motion.matches || !window.IntersectionObserver) finish();
    else {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          observer?.disconnect();
          animate();
        }
      }, { threshold: 0.35 });
      observer.observe(element);
    }
    const onMotionChange = () => {
      if (motion.matches) {
        started = true;
        observer?.disconnect();
        finish();
      }
    };
    motion.addEventListener("change", onMotionChange);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", onMotionChange);
    };
  }, [value, delay]);

  return <span ref={container} className={styles.counter} data-count-up={value} data-count-state="pending">
    <span className={styles.reserve} aria-hidden="true">{value}</span>
    <span ref={display} className={styles.value} aria-hidden="true" data-count-visual>{value}</span>
    <span className="visually-hidden">{value}</span>
  </span>;
}
