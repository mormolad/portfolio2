import type { TechItem } from "@/types/content";
import { SectionShell } from "@/components/layout/SectionShell";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { RevealGroup } from "@/components/ui/RevealGroup";
import styles from "./TechArsenalSection.module.css";

interface TechArsenalSectionProps {
  techStack: TechItem[];
}

export function TechArsenalSection({ techStack }: TechArsenalSectionProps) {
  return (
    <SectionShell id="tech" number="04" title="Tech Arsenal">
      <RevealGroup className={styles.list}>
        {techStack.map((item) => (
          <div key={item.name} className="reveal-item">
            <ProgressBar name={item.name} level={item.level} />
          </div>
        ))}
      </RevealGroup>
    </SectionShell>
  );
}
