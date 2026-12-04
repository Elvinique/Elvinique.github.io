import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card ${project.featured ? "project-card-featured" : ""}`}>
      <div className="project-card-top">
        <span className="project-number">{project.number}</span>
        <span className="project-status">{project.status}</span>
      </div>
      <div className="project-card-body">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.name}</h3>
        <p className="project-summary">{project.summary}</p>
        <div className="contribution-block">
          <span className="contribution-label">My contribution</span>
          <p>{project.contribution}</p>
        </div>
        <ul className="tag-list" aria-label="Technologies">
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
      {(project.href || project.secondaryHref) && (
        <div className="project-links">
          {project.href && (
            <a href={project.href} target="_blank" rel="noreferrer">
              {project.hrefLabel ?? "Explore project"} <ArrowUpRight size={15} />
            </a>
          )}
          {project.secondaryHref && (
            <a className="secondary-project-link" href={project.secondaryHref} target="_blank" rel="noreferrer">
              {project.secondaryLabel ?? "More details"} <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      )}
    </article>
  );
}
