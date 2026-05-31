import { getContent } from "@/lib/content";
import { HeroSection } from "@/sections/HeroSection";
import { AboutSection } from "@/sections/AboutSection";
import { MissionsSection } from "@/sections/MissionsSection";
import { TechArsenalSection } from "@/sections/TechArsenalSection";
import { SkillNetworkSection } from "@/sections/SkillNetworkSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { ExperimentsSection } from "@/sections/ExperimentsSection";
import { TerminalSection } from "@/sections/TerminalSection";
import { PhilosophySection } from "@/sections/PhilosophySection";
import { MissionControlSection } from "@/sections/MissionControlSection";

export default async function Home() {
  const content = await getContent();

  return (
    <>
      <HeroSection hero={content.site.hero} codename={content.site.identity.codename} />
      <AboutSection about={content.site.about} />
      <MissionsSection missions={content.missions} />
      <TechArsenalSection techStack={content.techStack} />
      <SkillNetworkSection skillNetwork={content.skillNetwork} />
      <ProjectsSection projects={content.projects} />
      <ExperimentsSection experiments={content.experiments} />
      <TerminalSection
        site={content.site}
        projects={content.projects}
        missions={content.missions}
        techStack={content.techStack}
        terminal={content.terminal}
      />
      <PhilosophySection philosophy={content.philosophy} />
      <MissionControlSection missionControl={content.site.missionControl} />
    </>
  );
}
