import type {
  Mission,
  Project,
  SiteContent,
  TechItem,
  TerminalContent,
} from "@/types/content";

export type TerminalAction =
  | "scroll"
  | "openGithub"
  | "toggleTheme"
  | "clear"
  | "listProjects"
  | "listSkills"
  | "listMissions"
  | "listTech"
  | "listContact";

export interface TerminalResult {
  lines: string[];
  action?: TerminalAction;
  payload?: string;
}

interface EngineContext {
  site: SiteContent;
  projects: Project[];
  missions: Mission[];
  techStack: TechItem[];
  terminal: TerminalContent;
  onThemeToggle?: () => void;
  onScroll?: (sectionId: string) => void;
}

export function createTerminalEngine(ctx: EngineContext) {
  const { terminal, site, projects, missions, techStack } = ctx;

  function resolveSection(input: string): string | null {
    const key = input.toLowerCase().trim();
    return terminal.sectionAliases[key] ?? null;
  }

  function execute(raw: string): TerminalResult {
    const trimmed = raw.trim();
    if (!trimmed) return { lines: [] };

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(" ");

    if (terminal.easterEggs[cmd]) {
      return { lines: [terminal.easterEggs[cmd]] };
    }

    const command = terminal.commands[cmd];
    if (!command) {
      return { lines: [`command not found: ${cmd}`, "type 'help' for available commands"] };
    }

    if (command.output) {
      return { lines: command.output };
    }

    switch (command.action) {
      case "scroll": {
        const sectionId = resolveSection(arg);
        if (!sectionId) {
          return {
            lines: [
              "usage: goto <section>",
              "sections: hero, about, missions, tech, skills, projects, experiments, philosophy, contact",
            ],
          };
        }
        ctx.onScroll?.(sectionId);
        return { lines: [`navigating to section: ${sectionId}`], action: "scroll", payload: sectionId };
      }
      case "openGithub":
        if (typeof window !== "undefined") window.open(site.links.github, "_blank");
        return { lines: [`opening ${site.links.github}`], action: "openGithub" };
      case "toggleTheme":
        ctx.onThemeToggle?.();
        return { lines: ["theme toggled"], action: "toggleTheme" };
      case "clear":
        return { lines: [], action: "clear" };
      case "listProjects":
        return {
          lines: projects.map(
            (p) => `[${p.number}] ${p.title} — ${p.type}`
          ),
        };
      case "listMissions":
        return {
          lines: missions.map(
            (m) => `MODULE: ${m.module} | ${m.title} | STATUS: ${m.status}`
          ),
        };
      case "listSkills":
        return {
          lines: techStack.slice(0, 8).map((t) => `${t.name}: ${t.level}%`),
        };
      case "listTech":
        return {
          lines: techStack.map((t) => `[ ${t.name} ] ${"█".repeat(Math.round(t.level / 10))}${"░".repeat(10 - Math.round(t.level / 10))} ${t.level}%`),
        };
      case "listContact":
        return {
          lines: site.missionControl.channels.map(
            (c) => `${c.label}: ${c.url}`
          ),
        };
      default:
        return { lines: ["unknown action"] };
    }
  }

  function autocomplete(input: string): string | null {
    const trimmed = input.trim().toLowerCase();
    if (!trimmed) return null;
    const commands = Object.keys(terminal.commands);
    const match = commands.find((c) => c.startsWith(trimmed));
    return match ?? null;
  }

  return { execute, autocomplete, welcome: terminal.welcome, prompt: terminal.prompt };
}
