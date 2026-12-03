import { FiPlus } from "react-icons/fi";
import type { Project } from "@/types/project";
import { TechChips } from "./TechChips";

export function ProjectFacts({ project, intro }: { project: Project; intro: string }) {
  const facts = [
    ["Role", project.role],
    ["Year", project.year?.toString()],
    ["What I built", project.summary],
    ["Challenge", project.problem],
    ["Result", project.result],
  ].filter(([, value]) => value && value !== intro);
  const hasStack = project.techStack.length > 0 || project.tags.length > 0;
  const serviceGallery = project.slug.current === "elham";
  if (!facts.length && !project.highlights.length && !hasStack && !project.fullPageScreenshot && !serviceGallery) return null;

  return (
    <details className="study-notes">
      <summary>Project details <FiPlus aria-hidden="true" /></summary>
      <div className="study-notes-body">
        {facts.length > 0 && (
          <dl className="project-facts">
            {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd dir="auto">{value}</dd></div>)}
          </dl>
        )}
        {project.highlights.length > 0 && (
          <ul className="project-highlights" aria-label="Implementation notes">
            {project.highlights.map((line) => <li key={line} dir="auto">{line}</li>)}
          </ul>
        )}
        {serviceGallery && <img className="study-detail" src="/projects/elham-services.webp" width={960} height={540}
          alt="Elham’s service gallery showing mobile UI designs between the previous and next controls." loading="lazy" decoding="async" />}
        {hasStack && <TechChips technologies={project.techStack} tags={project.tags} />}
        {project.fullPageScreenshot && <a className="study-back" href={project.fullPageScreenshot.url}>View full-page screenshot</a>}
      </div>
    </details>
  );
}
