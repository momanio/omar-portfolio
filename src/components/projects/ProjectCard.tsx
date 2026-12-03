import type { CSSProperties } from "react";
import { FiArrowRight } from "react-icons/fi";
import type { Project } from "@/types/project";
import { projectIntro } from "@/utils/project";
import { studyPath } from "@/utils/projectRoutes";
import { BrowserFrame } from "./BrowserFrame";

export function ProjectCard({ project, active, onOpen }: { project: Project; active: boolean; onOpen: (project: Project, button: HTMLButtonElement) => void }) {
  const path = studyPath(project.slug.current);
  const intro = projectIntro(project);
  const action = <>View case study <FiArrowRight aria-hidden="true" /></>;
  const style = project.accentColor ? { "--project-accent": project.accentColor } as CSSProperties : undefined;
  return (
    <article data-project-card className="project-card" aria-labelledby={`project-title-${project._id}`} style={style}>
      <div className="project-preview-stage"><BrowserFrame key={`${project._id}-${active}`} project={project} active={active} /></div>
      <div className="project-card-copy">
        <h3 id={`project-title-${project._id}`} dir="auto">{project.title}</h3>
        {intro && <p className="project-intro" dir="auto">{intro}</p>}
        {path ? (
          <a href={path} data-project-open className="project-read" aria-label={`View ${project.title} case study`}>{action}</a>
        ) : (
          <button type="button" data-project-open className="project-read" aria-label={`View ${project.title} case study`}
            aria-haspopup="dialog" onClick={(event) => onOpen(project, event.currentTarget)}>{action}</button>
        )}
      </div>
    </article>
  );
}
