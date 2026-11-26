"use client";

import Link from "next/link";

interface ProjectItem {
  title: string;
  description: string;
  category: string;
  icon: string;
  tags: string[];
  timeline: {
    start: string;
    end: string;
  };
  company: string;
  url?: string;
}

interface ProjectsData {
  items: ProjectItem[];
  categories: {
    id: string;
    name: string;
  }[];
}

interface ProjectsProps {
  data: ProjectsData;
}

const Projects = ({ data }: ProjectsProps) => {
  return (
    <section id="projects" className="py-20 md:py-28 px-4 md:px-6 border-t border-[var(--qb-line)]">
      <div className="container mx-auto">
        <p className="qb-label mb-3 text-center">Selected work</p>
        <h2 className="qb-section-title text-center mb-14">Featured Projects</h2>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch"
          id="projects-grid"
        >
          {data.items.map((project, index) => {
            const CardContent = (
              <div className="project-card animate-on-scroll h-full flex flex-col p-6">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="font-display text-xl text-[var(--qb-parchment)] mb-1">
                      {project.title}
                    </h3>
                    <p className="qb-label !normal-case tracking-normal">{project.company}</p>
                  </div>
                  <i className={`fas ${project.icon} text-[var(--qb-muted)] text-sm mt-1`}></i>
                </div>
                <p className="qb-label mb-3">
                  {project.timeline.start} — {project.timeline.end}
                </p>
                <p className="font-ui text-sm text-[var(--qb-muted)] leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>
                <p className="font-ui text-xs text-[var(--qb-muted)]/70 leading-relaxed mb-4">
                  {project.tags.join(" · ")}
                </p>
                {project.url && (
                  <span className="font-ui text-sm text-[var(--qb-parchment)] mt-auto inline-flex items-center gap-2">
                    Visit project <i className="fas fa-arrow-right text-[0.65rem]"></i>
                  </span>
                )}
              </div>
            );

            return project.url ? (
              <Link
                key={index}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full"
                aria-label={`Visit project: ${project.title}`}
              >
                {CardContent}
              </Link>
            ) : (
              <div key={index} className="h-full">
                {CardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
