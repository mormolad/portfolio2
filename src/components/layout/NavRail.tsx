"use client";

import type { SectionNav } from "@/types/content";
import { scrollToSection } from "@/lib/gsap";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useIsMounted } from "@/hooks/useIsMounted";
import { useMemo } from "react";
import styles from "./NavRail.module.css";

interface NavRailProps {
  sections: SectionNav[];
}

export function NavRail({ sections }: NavRailProps) {
  const mounted = useIsMounted();
  const sectionIds = useMemo(() => sections.map((s) => s.id), [sections]);
  const activeId = useActiveSection(sectionIds);

  return (
    <nav className={styles.rail} aria-label="Навигация по секциям" suppressHydrationWarning>
      {sections.map((section) => {
        const isActive = mounted && activeId === section.id;

        return (
          <button
            key={section.id}
            type="button"
            className={[styles.item, isActive && styles.active].filter(Boolean).join(" ")}
            onClick={() => scrollToSection(section.id)}
            aria-label={section.label}
            {...(isActive ? { "aria-current": "page" as const } : {})}
          >
            <span className={styles.num}>{section.number}</span>
          </button>
        );
      })}
    </nav>
  );
}
