"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/gsap";
import type { SiteHero } from "@/types/content";
import { AnimatedConsole, ConsolePlaceholder } from "@/components/hero/AnimatedConsole";
import { useIsMounted } from "@/hooks/useIsMounted";
import styles from "./HeroSection.module.css";

function HeroConsole({ lines }: { lines: string[] }) {
  const mounted = useIsMounted();
  return mounted ? (
    <AnimatedConsole lines={lines} />
  ) : (
    <ConsolePlaceholder lines={lines} />
  );
}

interface HeroSectionProps {
  hero: SiteHero;
  codename: string;
}

export function HeroSection({ hero, codename }: HeroSectionProps) {
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    registerGsap();
    const el = titleRef.current;
    if (!el) return;

    const lineEls = el.querySelectorAll(`.${styles.line}`);
    gsap.fromTo(
      lineEls,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }
    );
  }, [hero.lines]);

  return (
    <section id="hero" className={styles.hero} aria-label="Hero Terminal">
      <div className={styles.grid}>
        <div className={styles.left}>
          <span className={styles.codename}>{codename}</span>
          <div ref={titleRef} className={styles.titleBlock}>
            {hero.lines.map((line, i) => (
              <span key={i} className={styles.line}>
                {line}
              </span>
            ))}
          </div>
          <p className={styles.subtitle}>{hero.subtitle}</p>
        </div>
        <div className={styles.right}>
          <HeroConsole lines={hero.console} />
        </div>
      </div>
    </section>
  );
}
