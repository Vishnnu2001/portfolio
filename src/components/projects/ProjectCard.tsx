import Image from "next/image";
import { ArrowUpRight, ExternalLink, Eye } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { ProjectItem } from "@/types/project";

interface ProjectCardProps {
  project: ProjectItem;
  onViewDetails: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onViewDetails }: ProjectCardProps) {
  const visibleTech = project.technologies.slice(0, 6);
  const remainingCount = project.technologies.length - visibleTech.length;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#DFCFB5] bg-[#FBF6EC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A6752E] hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#DFCFB5] bg-[#F5ECDC] p-2">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain p-2"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl font-semibold text-[#1A1714] transition-colors group-hover:text-[#A6752E]">
              {project.title}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-[#A6752E]">
              {project.subtitle}
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-[#DFCFB5] bg-[#F5ECDC] px-2.5 py-0.5 text-[11px] font-medium text-[#6E6254]">
            {project.year}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#6E6254]">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {visibleTech.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#DFCFB5] bg-[#F5ECDC] px-2.5 py-1 text-[11px] font-medium text-[#1A1714]"
            >
              {tech}
            </span>
          ))}
          {remainingCount > 0 && (
            <span className="rounded-md border border-[#DFCFB5] bg-[#F5ECDC] px-2.5 py-1 text-[11px] font-medium text-[#6E6254]">
              +{remainingCount} more
            </span>
          )}
        </div>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DFCFB5] pt-4">
            <div className="flex flex-wrap items-center gap-2">
              {project.repos.map((repo) => (
                <a
                  key={repo.label}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={
                    repo.isPlaceholder
                      ? `${repo.label} repository (placeholder URL)`
                      : `${repo.label} repository`
                  }
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#DFCFB5] bg-[#F5ECDC] px-2.5 py-1.5 text-xs font-medium text-[#1A1714] transition-colors hover:border-[#A6752E] hover:text-[#A6752E]"
                >
                  <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{repo.label}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                </a>
              ))}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#DFCFB5] bg-[#F5ECDC] px-2.5 py-1.5 text-xs font-medium text-[#1A1714] transition-colors hover:border-[#A6752E] hover:text-[#A6752E]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => onViewDetails(project)}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#1A1714] px-3 py-1.5 text-xs font-medium text-[#F5ECDC] transition-colors hover:bg-[#A6752E] cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Details</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
