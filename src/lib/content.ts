"use cache";

import site from "../../content/site.json";
import missions from "../../content/missions.json";
import techStack from "../../content/tech-stack.json";
import skillNetwork from "../../content/skill-network.json";
import projects from "../../content/projects.json";
import experiments from "../../content/experiments.json";
import philosophy from "../../content/philosophy.json";
import terminal from "../../content/terminal-commands.json";

import type { PortfolioContent } from "@/types/content";

export async function getContent(): Promise<PortfolioContent> {
  return {
    site: site as PortfolioContent["site"],
    missions: missions as PortfolioContent["missions"],
    techStack: techStack as PortfolioContent["techStack"],
    skillNetwork: skillNetwork as PortfolioContent["skillNetwork"],
    projects: projects as PortfolioContent["projects"],
    experiments: experiments as PortfolioContent["experiments"],
    philosophy: philosophy as PortfolioContent["philosophy"],
    terminal: terminal as PortfolioContent["terminal"],
  };
}

export async function getSiteContent() {
  return site;
}
