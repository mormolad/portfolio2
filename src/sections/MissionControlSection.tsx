import type { MissionControl } from "@/types/content";
import { SectionShell } from "@/components/layout/SectionShell";
import { RevealGroup } from "@/components/ui/RevealGroup";
import styles from "./MissionControlSection.module.css";

interface MissionControlSectionProps {
  missionControl: MissionControl;
}

export function MissionControlSection({ missionControl }: MissionControlSectionProps) {
  return (
    <SectionShell id="contact" number="10" title={missionControl.headline}>
      <RevealGroup className={styles.wrap}>
        <div className={`${styles.telemetry} reveal-item`}>
          <div className={styles.row}>
            <span className="label">Status</span>
            <span className={`${styles.value} accent-green`}>{missionControl.status}</span>
          </div>
          <div className={styles.row}>
            <span className="label">Location</span>
            <span className={styles.value}>{missionControl.location}</span>
          </div>
          <div className={styles.row}>
            <span className="label">Next Project</span>
            <span className={`${styles.value} accent-cyan`}>{missionControl.nextProject}</span>
          </div>
        </div>

        <p className={`${styles.cta} reveal-item`}>{missionControl.cta}</p>

        <div className={`${styles.channels} reveal-item`}>
          {missionControl.channels.map((ch) => (
            <a
              key={ch.id}
              href={ch.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.channel}
            >
              [ {ch.label.toUpperCase()} ]
            </a>
          ))}
        </div>
      </RevealGroup>
    </SectionShell>
  );
}
