"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectDetails } from "@/components/projects/ProjectDetails";
import { PROJECTS } from "@/data/projects";
import { ProjectItem } from "@/types/project";

export function AllProjectsClient() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section className="bg-[#FBF6EC] py-12 sm:py-16">
      <Container>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-md border border-[#DFCFB5] bg-[#F5ECDC] px-4 py-2 text-xs font-medium text-[#1A1714] transition-colors hover:border-[#A6752E] hover:text-[#A6752E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <span className="inline-flex items-center rounded-full border border-[#DFCFB5] bg-[#F5ECDC] px-3.5 py-1 text-xs font-medium text-[#A6752E]">
            {PROJECTS.length} {PROJECTS.length === 1 ? "Project" : "Projects"}
          </span>
        </div>

        <SectionHeading
          eyebrow="Portfolio Archive"
          title="All Projects"
          subtitle="Complete collection of full-stack web applications, RESTful APIs, and academic software systems."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onViewDetails={setSelectedProject}
            />
          ))}
        </div>
      </Container>

      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
