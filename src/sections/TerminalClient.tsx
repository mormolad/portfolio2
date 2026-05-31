"use client";

import type {
  Mission,
  Project,
  SiteContent,
  TechItem,
  TerminalContent,
} from "@/types/content";
import { InteractiveTerminal } from "@/components/terminal/InteractiveTerminal";
import { TerminalPlaceholder } from "@/components/terminal/TerminalPlaceholder";
import { useIsMounted } from "@/hooks/useIsMounted";
import styles from "./TerminalSection.module.css";

interface TerminalClientProps {
  site: SiteContent;
  projects: Project[];
  missions: Mission[];
  techStack: TechItem[];
  terminal: TerminalContent;
}

export function TerminalClient(props: TerminalClientProps) {
  const mounted = useIsMounted();

  return (
    <div className={styles.wrap}>
      {mounted ? (
        <InteractiveTerminal {...props} />
      ) : (
        <TerminalPlaceholder
          welcome={props.terminal.welcome}
          prompt={props.terminal.prompt}
        />
      )}
    </div>
  );
}
