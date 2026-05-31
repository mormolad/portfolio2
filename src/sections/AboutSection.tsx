import type { SiteAbout } from "@/types/content";
import { SectionShell } from "@/components/layout/SectionShell";
import { Panel } from "@/components/ui/Panel";
import { RevealGroup } from "@/components/ui/RevealGroup";
import styles from "./AboutSection.module.css";

interface AboutSectionProps {
  about: SiteAbout;
}

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <SectionShell id="about" number="02" title="Digital Identity">
      <RevealGroup className={styles.grid}>
        <Panel className={`${styles.side} reveal-item`}>
          <span className="label">Operator Profile</span>
          <p className={styles.bio}>{about.bio}</p>
        </Panel>
        <div className={styles.fields}>
          {about.fields.map((field) => (
            <Panel
              key={field.label}
              accent={field.accent ?? "none"}
              className={`${styles.field} reveal-item`}
            >
              <span className="label">{field.label}</span>
              <span
                className={`${styles.value} ${
                  field.accent ? `accent-${field.accent}` : ""
                }`}
              >
                {field.value}
              </span>
            </Panel>
          ))}
        </div>
      </RevealGroup>
    </SectionShell>
  );
}
