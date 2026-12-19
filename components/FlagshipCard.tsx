"use client";

import { useState } from "react";
import Image from "next/image";
import { FiArrowUpRight, FiInfo, FiLock } from "react-icons/fi";
import { ProjectMeta } from "@/data/projects-meta";
import { ProjectModal } from "./ProjectModal";

interface FlagshipCardProps {
  project: ProjectMeta;
}

export function FlagshipCard({ project }: FlagshipCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <article className="group flex flex-col rounded-xl border border-border bg-card transition-colors hover:border-foreground/25 overflow-hidden">
        {/* Visual Preview */}
        <div
          onClick={() => setIsModalOpen(true)}
          className="relative aspect-16/10 w-full bg-muted/60 border-b border-border overflow-hidden cursor-pointer"
        >
          {project.image && (
            <Image
              src={project.image}
              alt={`${project.name} live app preview`}
              fill
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              unoptimized={project.image.startsWith("http")}
            />
          )}

          {project.status && (
            <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-background/90 backdrop-blur-sm border border-border text-foreground shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {project.status}
            </span>
          )}

          {project.details?.gallery && project.details.gallery.length > 0 && (
            <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-background/90 backdrop-blur-sm border border-border text-foreground shadow-xs">
              {project.details.gallery.length} screenshots
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col grow">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-foreground">
                {project.name}
              </h3>
              {project.tagline && (
                <p className="text-xs font-mono text-muted-foreground mt-0.5">
                  {project.tagline}
                </p>
              )}
            </div>
            {project.visibility === "Private Repo" && (
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground shrink-0">
                <FiLock className="w-3 h-3" aria-hidden="true" />
                Private
              </span>
            )}
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed mb-5 grow">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-muted text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="pt-4 border-t border-border flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <FiInfo className="w-3.5 h-3.5" aria-hidden="true" />
              Screenshots &amp; Overview
            </button>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline underline-offset-4"
              >
                Visit {project.liveUrl.replace(/^https?:\/\//, "")}
                <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>

      <ProjectModal
        project={project}
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </>
  );
}
