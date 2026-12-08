import { ExternalLink, Github } from "lucide-react";
import type { PortfolioProject } from "@/data/portfolio";
import { TechIcon } from "@/components/tech-icon";

export function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <article className="bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-1 duration-300 flex flex-col">
      <div
        className="aspect-video relative overflow-hidden flex flex-col justify-between p-5 bg-gray-100 dark:bg-gray-800"
        style={{
          backgroundImage: `linear-gradient(135deg, ${project.accentFrom}1f 0%, ${project.accentTo}26 100%)`,
        }}
      >
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "18px 18px",
          }}
        />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/85 dark:bg-gray-900/85 text-gray-800 dark:text-gray-200 border border-gray-200/70 dark:border-gray-700/70">
            {project.codeBadge}
          </span>
          <div className="flex items-center gap-1.5">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech.name}
                className="w-7 h-7 rounded-md bg-white/90 dark:bg-gray-900/90 border border-gray-200/70 dark:border-gray-700/70 grid place-items-center shadow-xs"
                aria-hidden="true"
              >
                <TechIcon name={tech.name} size={15} />
              </span>
            ))}
          </div>
        </div>
        <div className="relative z-10">
          <p className="text-xs font-medium text-gray-600 dark:text-gray-300 mb-0.5">
            {project.subtitle}
          </p>
          <p className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">
            {project.title}
          </p>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
          {project.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-5 text-base leading-relaxed flex-1">
          {project.description}
        </p>

        {project.ecosystemNote && (
          <div className="mb-5 pl-3.5 py-1 border-l-2 border-[#3DDC84]/70 dark:border-[#4B8BBE]/70">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-800 dark:text-gray-200 mb-1">
              {project.ecosystemNote.title}
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {project.ecosystemNote.text}
            </p>
          </div>
        )}

        <ul className="flex flex-wrap gap-2 mb-5 p-0 list-none" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <li
              key={tech.name}
              className={`tech-badge ${tech.isMain ? "tech-badge-main" : ""}`}
              data-tooltip={tech.name}
              aria-label={tech.name}
              tabIndex={0}
            >
              <TechIcon name={tech.name} size={20} />
              <span className="sr-only">{tech.name}</span>
            </li>
          ))}
        </ul>

        {project.links.length > 0 && (
          <div className="flex flex-wrap gap-5 pt-3 border-t border-gray-100 dark:border-gray-800">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#16a34a] dark:hover:text-[#4B8BBE] transition-colors"
              >
                {link.kind === "code" ? (
                  <Github className="w-4 h-4" />
                ) : (
                  <ExternalLink className="w-4 h-4" />
                )}
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
