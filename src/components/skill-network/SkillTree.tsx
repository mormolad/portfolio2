"use client";

import { useEffect, useRef, useState } from "react";
import type { SkillCategory } from "@/types/content";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/gsap";
import { useIsMounted } from "@/hooks/useIsMounted";
import styles from "./SkillTree.module.css";

interface SkillTreeProps {
  categories: SkillCategory[];
}

export function SkillTree({ categories }: SkillTreeProps) {
  const mounted = useIsMounted();
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    if (!mounted || prefersReducedMotion()) return;
    registerGsap();
    const svg = svgRef.current;
    const container = containerRef.current;
    if (!svg || !container) return;

    const paths = svg.querySelectorAll("line");
    gsap.fromTo(
      paths,
      { strokeDashoffset: 100 },
      {
        strokeDashoffset: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: container,
          start: "top 70%",
          once: true,
        },
      }
    );
  }, [categories, mounted]);

  return (
    <div ref={containerRef} className={styles.wrapper}>
      {mounted ? (
        <svg ref={svgRef} className={styles.lines} aria-hidden="true">
          {categories.map((cat, ci) =>
            cat.skills.map((_, si) => (
              <line
                key={`${cat.id}-${si}`}
                x1={`${15 + ci * 22}%`}
                y1="8%"
                x2={`${15 + ci * 22}%`}
                y2={`${18 + si * 8}%`}
                stroke="rgba(0, 229, 255, 0.3)"
                strokeWidth={1}
              />
            ))
          )}
        </svg>
      ) : null}
      <div className={styles.grid}>
        {categories.map((cat) => (
          <div
            key={cat.id}
            className={[styles.category, hovered === cat.id && styles.highlight]
              .filter(Boolean)
              .join(" ")}
            onMouseEnter={() => setHovered(cat.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <div className={`${styles.catLabel} accent-${cat.accent}`}>
              {cat.label}
            </div>
            <ul className={styles.skills}>
              {cat.skills.map((skill) => (
                <li key={skill} className={styles.skill}>
                  <span className={styles.branch}>├─</span> {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
