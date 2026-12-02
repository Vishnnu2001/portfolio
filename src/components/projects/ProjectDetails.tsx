"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { ProjectItem } from "@/types/project";

interface ProjectDetailsProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const hasPlaceholderRepos = project.repos.some((r) => r.isPlaceholder);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-details-title"
    >
      <div
        className="fixed inset-0 bg-[#1A1714]/55 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#DFCFB5] bg-[#FBF6EC] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#DFCFB5] bg-[#FBF6EC]/95 px-6 py-4 backdrop-blur-xs">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A6752E]">
              {project.year}
            </p>
            <h3
              id="project-details-title"
              className="font-serif text-xl font-semibold text-[#1A1714] sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DFCFB5] bg-[#F5ECDC] text-[#1A1714] transition-colors hover:border-[#A6752E] hover:text-[#A6752E] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DFCFB5] bg-[#F5ECDC]">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 672px"
              className="object-contain p-2"
            />
          </div>

          <div>
            <p className="text-sm font-medium text-[#A6752E]">
              {project.subtitle}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#6E6254] sm:text-base">
              {project.description}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A1714]">
              Key Implementation Highlights
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#6E6254]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#A6752E]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A1714]">
              Technologies Used
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#DFCFB5] bg-[#F5ECDC] px-3 py-1 text-xs font-medium text-[#1A1714]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-[#DFCFB5] pt-5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A1714]">
              Repositories &amp; Links
            </h4>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {project.repos.map((repo) => (
                <a
                  key={repo.label}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#DFCFB5] bg-[#F5ECDC] px-4 py-2 text-xs font-medium text-[#1A1714] transition-colors hover:border-[#A6752E] hover:text-[#A6752E]"
                >
                  <FaGithub className="h-4 w-4" aria-hidden="true" />
                  <span>{repo.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                </a>
              ))}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#1A1714] px-4 py-2 text-xs font-medium text-[#F5ECDC] transition-colors hover:bg-[#A6752E]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
            {hasPlaceholderRepos && (
              <p className="mt-2.5 text-xs text-[#6E6254]">
                Note: Repository links currently use placeholder URLs in{" "}
                <code className="rounded bg-[#F5ECDC] px-1 py-0.5 text-[#1A1714]">
                  src/data/projects.ts
                </code>
                .
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
