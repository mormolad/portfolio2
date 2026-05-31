import type { Project } from "@/types/content";
import { SectionShell } from "@/components/layout/SectionShell";
import { RevealGroup } from "@/components/ui/RevealGroup";
import styles from "./ProjectsSection.module.css";

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <SectionShell id="projects" number="06" title="Project Showcase">
      <RevealGroup className={styles.list}>
        {projects.map((project) => (
          <article key={project.id} className={`${styles.card} reveal-item`}>
            <div className={styles.imageWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={project.title}
                className={styles.image}
              />
              <div className={styles.overlay}>
                <span className="label">Project {project.number}</span>
                <h3 className={styles.title}>{project.title}</h3>
                <span className={styles.meta}>
                  {project.date} · {project.type}
                </span>
              </div>
            </div>
            <div className={styles.body}>
              <p className={styles.story}>{project.story}</p>
              <div className={styles.tech}>
                {project.tech.map((t) => (
                  <span key={t} className={styles.tag}>
                    {t}
                  </span>
                ))}
              </div>
              <p className={styles.result}>
                <span className="label">Result </span>
                <span className="accent-green">{project.result}</span>
              </p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                [ VIEW PROJECT ]
              </a>
            </div>
          </article>
        ))}
      </RevealGroup>
    </SectionShell>
  );
}
