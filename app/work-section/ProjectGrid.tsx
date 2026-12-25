"use client";

import ProjectCard from "./ProjectCard";
import {
  devProjects,
  HOME_PROJECT_COUNT,
  ProjectProps,
} from "./projectDetails";
import type { SanityProject } from "../../sanity/lib/types";

type ProjectGridProps = {
  projects?: SanityProject[] | null;
};

const ProjectGrid = ({ projects }: ProjectGridProps) => {
  const cmsList: ProjectProps[] | null =
    projects && projects.length > 0
      ? projects
          .filter((p) => p.imageUrl)
          .map((p, index) => ({
            id: index,
            name: p.name,
            description: p.description,
            technologies: p.technologies || [],
            github: p.github || "https://github.com/",
            demo: p.demo || "",
            image: p.imageUrl as string,
            available: p.available !== false,
          }))
      : null;

  // Prefer local projectDetails (structured Problem/Solution/highlights).
  // Fall back to Sanity when local list is empty.
  const list =
    (devProjects as ProjectProps[]).length > 0
      ? (devProjects as ProjectProps[]).slice(0, HOME_PROJECT_COUNT)
      : cmsList && cmsList.length > 0
        ? cmsList
        : [];

  return (
    <div className="grid w-[90%] grid-cols-1 gap-y-8 gap-x-6 overflow-hidden sm:gap-y-10 lg:max-w-[1200px] lg:grid-cols-1">
      {list.map((project: ProjectProps) => (
        <ProjectCard
          id={project.id}
          key={`${project.id}-${project.name}`}
          slug={project.slug}
          name={project.name}
          description={project.description}
          problem={project.problem}
          solution={project.solution}
          highlights={project.highlights}
          technologies={project.technologies}
          github={project.github}
          demo={project.demo}
          image={project.image}
          available={project.available}
        />
      ))}
    </div>
  );
};

export default ProjectGrid;
