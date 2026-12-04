"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { projects } from "@/data/portfolio";
import { ProjectCard } from "@/components/project-card";
import { TechIcon } from "@/components/tech-icon";

export function ProjectsSection() {
  const [selectedTech, setSelectedTech] = useState<string>("All");
  const [showMainOnly, setShowMainOnly] = useState<boolean>(true);

  const filterTags = useMemo(() => {
    const names = projects.flatMap((project) =>
      project.technologies
        .filter((tech) => (showMainOnly ? tech.isMain : true))
        .map((tech) => tech.name),
    );
    return ["All", ...Array.from(new Set(names))];
  }, [showMainOnly]);

  const activeFilter = filterTags.includes(selectedTech) ? selectedTech : "All";

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((project) =>
      project.technologies.some((tech) => tech.name === activeFilter),
    );
  }, [activeFilter]);

  return (
    <section id="projects" className="py-20 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-900 dark:text-white">
          Projects
        </h2>

        <div className="flex justify-center mb-4">
          <button
            type="button"
            onClick={() => setShowMainOnly((prev) => !prev)}
            className="text-sm text-gray-600 dark:text-gray-400 hover:text-[#16a34a] dark:hover:text-[#4B8BBE] transition-colors cursor-pointer"
          >
            {showMainOnly ? "Show all technologies" : "Show main technologies"}
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {filterTags.map((tag) => {
            const isSelected = activeFilter === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTech(tag)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer border ${
                  isSelected
                    ? "bg-[#3DDC84] dark:bg-[#4B8BBE] text-gray-950 dark:text-white border-transparent shadow-sm"
                    : "bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                {tag === "All" ? (
                  <Search className="w-4 h-4" />
                ) : (
                  <TechIcon name={tag} size={16} />
                )}
                <span>{tag}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
