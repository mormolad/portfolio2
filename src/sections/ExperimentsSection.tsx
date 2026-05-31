import type { Experiment } from "@/types/content";
import { SectionShell } from "@/components/layout/SectionShell";
import { Panel } from "@/components/ui/Panel";
import { RevealGroup } from "@/components/ui/RevealGroup";
import styles from "./ExperimentsSection.module.css";

interface ExperimentsSectionProps {
  experiments: Experiment[];
}

export function ExperimentsSection({ experiments }: ExperimentsSectionProps) {
  return (
    <SectionShell id="experiments" number="07" title="Experiment Lab">
      <RevealGroup className={styles.grid}>
        {experiments.map((exp) => (
          <Panel key={exp.id} accent="purple" className={`${styles.card} reveal-item`}>
            <div className={styles.header}>
              <span className="label">Status</span>
              <span className="accent-purple">{exp.status}</span>
            </div>
            <h3 className={styles.title}>{exp.title}</h3>
            <p className={styles.desc}>{exp.description}</p>
            <div className={styles.tags}>
              {exp.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
            <a
              href={exp.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              [ OPEN LAB ]
            </a>
          </Panel>
        ))}
      </RevealGroup>
    </SectionShell>
  );
}
