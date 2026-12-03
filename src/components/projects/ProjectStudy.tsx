import { useId } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import type { Project } from "@/types/project";
import { projectIntro } from "@/utils/project";
import { BrowserFrame } from "./BrowserFrame";
import { ProjectFacts } from "./ProjectFacts";
import { ProjectImage } from "./ProjectImage";

const archiveCaptions: Record<string, string> = {
  "bandar-coatch": "Staff sign in here to manage training and nutrition plans.",
  "baslex-project": "Clients and photographers enter through the gallery. Staff manage orders behind sign-in.",
  xitmnt: "The gaming and VR site greets visitors with a “Press Start” prompt.",
};

function PastryBoxPreview() {
  const group = useId();
  return (
    <figure className="study-order">
      <fieldset className="study-order-switch">
        <legend className="sr-only">Order preview language</legend>
        <label><input className="sr-only" type="radio" name={group} value="ar" defaultChecked /><span lang="ar">العربية</span></label>
        <label><input className="sr-only" type="radio" name={group} value="en" />English</label>
      </fieldset>
      <img className="study-order-ar" src="/projects/bee-box.webp" width={390} height={310} alt="Arabic order review showing two pastries totaling 14 JD." />
      <img className="study-order-en" src="/projects/bee-kept.webp" width={390} height={310} alt="English order review with the same two pastries and 14 JD total." />
      <figcaption>Two pastries, 14 JD in either language.</figcaption>
    </figure>
  );
}

export function ProjectStudy({ project, standalone = false }: { project: Project; standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const Subheading = standalone ? "h2" : "h3";
  const slug = project.slug.current;
  const intro = projectIntro(project);
  const hero = project.thumbnail ?? project.fullPageScreenshot;
  const gallery = project.gallery.filter((image, index, images) =>
    image.url !== hero?.url && image.url !== project.fullPageScreenshot?.url && images.findIndex((other) => other.url === image.url) === index);
  return (
    <article key={slug} className="project-study-content">
      <div className="study-overview">
        <header>
          <Heading id="project-study-title" dir="auto">{project.title}</Heading>
          {intro && <p className="project-intro" dir="auto">{intro}</p>}
          {(project.liveUrl || project.repoUrl) && (
            <div className="project-study-links">
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Open demo <FiArrowUpRight aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
              {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">View source <FiArrowUpRight aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
            </div>
          )}
        </header>
        {slug === "beebites" ? <PastryBoxPreview /> : hero && (
          <figure className="project-study-hero" data-study-image>
            {project.fullPageScreenshot ? (
              <BrowserFrame project={project} sizes="(min-width: 900px) 560px, 94vw" />
            ) : (
              <ProjectImage image={hero} className="h-auto w-full rounded-lg" />
            )}
            {archiveCaptions[slug] && <figcaption>{archiveCaptions[slug]}</figcaption>}
          </figure>
        )}
      </div>
      <ProjectFacts project={project} intro={intro} />
      {gallery.length > 0 && (
        <section className="project-study-block">
          <Subheading>A closer look</Subheading>
          <div className="project-gallery">{gallery.map((image) => <ProjectImage key={image.url} image={image} className="h-auto w-full rounded-lg" />)}</div>
        </section>
      )}
    </article>
  );
}
