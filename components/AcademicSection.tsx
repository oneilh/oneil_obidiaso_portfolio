"use client";

import { useState } from "react";
import { FiChevronDown, FiExternalLink, FiGithub, FiInfo } from "react-icons/fi";
import { ProjectMeta, morePublicRepos } from "@/data/projects-meta";
import { ProjectModal } from "./ProjectModal";

interface AcademicSectionProps {
  projects: ProjectMeta[];
}

export function AcademicSection({ projects }: AcademicSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectMeta | null>(null);

  return (
    <section id="academic" className="scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-foreground">
            School &amp; Archived Work
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            University capstone (submitted incomplete MVP), coursework, and smaller public repos.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border bg-card hover:bg-card-hover text-xs font-medium text-foreground transition-colors w-fit cursor-pointer"
        >
          <span>{isExpanded ? "Hide" : "Show"} archive</span>
          <FiChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              isExpanded ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {isExpanded && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col p-5 rounded-xl border border-border bg-card"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <h3 className="text-base font-bold text-foreground">
                      {project.name}
                    </h3>
                    {project.tagline && (
                      <p className="text-xs font-mono text-muted-foreground">
                        {project.tagline}
                      </p>
                    )}
                  </div>
                  {project.status && (
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground shrink-0">
                      {project.status}
                    </span>
                  )}
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4 grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                    <FiInfo className="w-3.5 h-3.5" aria-hidden="true" />
                    Details
                  </button>

                  <div className="flex items-center gap-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <FiGithub className="w-3.5 h-3.5" aria-hidden="true" />
                        GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-accent hover:underline underline-offset-4"
                      >
                        Live
                        <FiExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="pt-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3">
              Other Public Repositories
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {morePublicRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start justify-between gap-3 p-3.5 rounded-lg border border-border bg-card hover:border-foreground/25 transition-colors"
                >
                  <div>
                    <div className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                      {repo.name}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {repo.description}
                    </div>
                  </div>
                  <FiGithub
                    className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          isOpen={true}
          onOpenChange={(open) => {
            if (!open) setSelectedProject(null);
          }}
        />
      )}
    </section>
  );
}
