import type { Mission } from "@/types/content";
import { SectionShell } from "@/components/layout/SectionShell";
import { Panel } from "@/components/ui/Panel";
import { RevealGroup } from "@/components/ui/RevealGroup";
import styles from "./MissionsSection.module.css";

interface MissionsSectionProps {
  missions: Mission[];
}

export function MissionsSection({ missions }: MissionsSectionProps) {
  return (
    <SectionShell id="missions" number="03" title="Current Missions">
      <RevealGroup className={styles.grid}>
        {missions.map((mission) => (
          <Panel
            key={mission.id}
            accent={mission.accent}
            className={`${styles.card} reveal-item`}
          >
            <div className={styles.meta}>
              <span className="label">Module</span>
              <span className={styles.module}>{mission.module}</span>
            </div>
            <h3 className={styles.title}>{mission.title}</h3>
            <p className={styles.desc}>{mission.description}</p>
            <div className={styles.footer}>
              <span>
                <span className="label">Status </span>
                <span className={`accent-${mission.accent}`}>{mission.status}</span>
              </span>
              <span>
                <span className="label">Uptime </span>
                {mission.uptime}
              </span>
            </div>
          </Panel>
        ))}
      </RevealGroup>
    </SectionShell>
  );
}
