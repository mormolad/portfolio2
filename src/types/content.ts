export interface SiteMeta {
  title: string;
  description: string;
  ogImage: string;
  themeColor: string;
}

export interface SiteIdentity {
  name: string;
  codename: string;
}

export interface SiteHero {
  lines: string[];
  subtitle: string;
  console: string[];
}

export interface AboutField {
  label: string;
  value: string;
  accent?: "green" | "cyan" | "purple";
}

export interface SiteAbout {
  role: string;
  status: string;
  location: string;
  currentMission: string;
  bio: string;
  fields: AboutField[];
}

export interface ContactChannel {
  id: string;
  label: string;
  url: string;
  icon: string;
}

export interface MissionControl {
  headline: string;
  status: string;
  location: string;
  nextProject: string;
  cta: string;
  channels: ContactChannel[];
}

export interface SectionNav {
  id: string;
  number: string;
  label: string;
}

export interface SiteContent {
  meta: SiteMeta;
  identity: SiteIdentity;
  hero: SiteHero;
  about: SiteAbout;
  missionControl: MissionControl;
  links: { github: string };
  sections: SectionNav[];
}

export interface Mission {
  id: string;
  module: string;
  title: string;
  description: string;
  status: string;
  uptime: string;
  accent: "green" | "cyan" | "purple";
}

export interface TechItem {
  name: string;
  level: number;
  category: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  accent: "green" | "cyan" | "purple";
  skills: string[];
}

export interface SkillNetwork {
  categories: SkillCategory[];
}

export interface Project {
  id: string;
  number: string;
  title: string;
  date: string;
  type: string;
  story: string;
  tech: string[];
  result: string;
  image: string;
  link: string;
}

export interface Experiment {
  id: string;
  title: string;
  status: string;
  description: string;
  tags: string[];
  link: string;
}

export interface PhilosophyPrinciple {
  id: string;
  quote: string;
  annotation: string;
}

export interface PhilosophyContent {
  headline: string;
  subtitle: string;
  principles: PhilosophyPrinciple[];
}

export interface TerminalCommand {
  description: string;
  output?: string[];
  args?: string[];
  action?: string;
}

export interface TerminalContent {
  prompt: string;
  welcome: string[];
  commands: Record<string, TerminalCommand>;
  easterEggs: Record<string, string>;
  sectionAliases: Record<string, string>;
}

export interface PortfolioContent {
  site: SiteContent;
  missions: Mission[];
  techStack: TechItem[];
  skillNetwork: SkillNetwork;
  projects: Project[];
  experiments: Experiment[];
  philosophy: PhilosophyContent;
  terminal: TerminalContent;
}
