import type {
  Mission,
  Project,
  SiteContent,
  TechItem,
  TerminalContent,
} from "@/types/content";
import { SectionShell } from "@/components/layout/SectionShell";
import { TerminalClient } from "@/sections/TerminalClient";

interface TerminalSectionProps {
  site: SiteContent;
  projects: Project[];
  missions: Mission[];
  techStack: TechItem[];
  terminal: TerminalContent;
}

export function TerminalSection(props: TerminalSectionProps) {
  return (
    <SectionShell id="terminal" number="08" title="Interactive Terminal">
      <TerminalClient {...props} />
    </SectionShell>
  );
}
