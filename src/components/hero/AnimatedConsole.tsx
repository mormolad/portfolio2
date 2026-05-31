"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/gsap";
import styles from "./AnimatedConsole.module.css";

interface AnimatedConsoleProps {
  lines: string[];
}

export function AnimatedConsole({ lines }: AnimatedConsoleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    registerGsap();
    const container = containerRef.current;
    const cursor = cursorRef.current;
    if (!container || !cursor) return;

    const lineEls = container.querySelectorAll(`.${styles.line}`);
    gsap.fromTo(
      lineEls,
      { opacity: 0, x: -8 },
      { opacity: 1, x: 0, duration: 0.4, stagger: 0.3, delay: 0.5, ease: "power2.out" }
    );

    gsap.to(cursor, {
      opacity: 0,
      duration: 0.5,
      repeat: -1,
      yoyo: true,
      ease: "steps(1)",
    });
  }, [lines]);

  return (
    <div className={styles.console} aria-label="Системная консоль">
      <div className={styles.header}>
        <span className={styles.dot} data-color="red"></span>
        <span className={styles.dot} data-color="yellow"></span>
        <span className={styles.dot} data-color="green"></span>
        <span className={styles.title}>system.log</span>
      </div>
      <div ref={containerRef} className={styles.body}>
        {lines.map((line, i) => (
          <div key={i} className={styles.line}>
            {line}
          </div>
        ))}
        <span ref={cursorRef} className={styles.cursor} aria-hidden="true">
          |
        </span>
      </div>
    </div>
  );
}

export function ConsolePlaceholder({ lines }: AnimatedConsoleProps) {
  return (
    <div className={styles.console} aria-label="Системная консоль">
      <div className={styles.header}>
        <span className={styles.dot} data-color="red"></span>
        <span className={styles.dot} data-color="yellow"></span>
        <span className={styles.dot} data-color="green"></span>
        <span className={styles.title}>system.log</span>
      </div>
      <div className={styles.body}>
        {lines.map((line, i) => (
          <div key={i} className={styles.line}>
            {line}
          </div>
        ))}
        <span className={styles.cursorStatic} aria-hidden="true">
          |
        </span>
      </div>
    </div>
  );
}
