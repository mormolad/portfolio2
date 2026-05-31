import type { SkillNetwork } from "@/types/content";
import { SectionShell } from "@/components/layout/SectionShell";
import { SkillTree } from "@/components/skill-network/SkillTree";
import styles from "./SkillNetworkSection.module.css";

interface SkillNetworkSectionProps {
  skillNetwork: SkillNetwork;
}

export function SkillNetworkSection({ skillNetwork }: SkillNetworkSectionProps) {
  return (
    <SectionShell id="skills" number="05" title="Skill Network">
      <div className={styles.wrap}>
        <SkillTree categories={skillNetwork.categories} />
      </div>
    </SectionShell>
  );
}
