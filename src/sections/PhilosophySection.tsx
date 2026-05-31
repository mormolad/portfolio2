import type { PhilosophyContent } from "@/types/content";
import { SectionShell } from "@/components/layout/SectionShell";
import { RevealGroup } from "@/components/ui/RevealGroup";
import styles from "./PhilosophySection.module.css";

interface PhilosophySectionProps {
  philosophy: PhilosophyContent;
}

export function PhilosophySection({ philosophy }: PhilosophySectionProps) {
  return (
    <SectionShell id="philosophy" number="09" title={philosophy.headline}>
      <RevealGroup className={styles.wrap}>
        <p className={`${styles.subtitle} reveal-item`}>{philosophy.subtitle}</p>
        <div className={styles.list}>
          {philosophy.principles.map((p) => (
            <blockquote key={p.id} className={styles.item}>
              <div className={`${styles.itemRow} reveal-item`}>
                <span className={styles.id} aria-hidden="true">
                  {p.id}
                </span>
                <div className={styles.itemBody}>
                  <p className={styles.quote}>{p.quote}</p>
                  <cite className={styles.annotation}>{p.annotation}</cite>
                </div>
              </div>
            </blockquote>
          ))}
        </div>
      </RevealGroup>
    </SectionShell>
  );
}
