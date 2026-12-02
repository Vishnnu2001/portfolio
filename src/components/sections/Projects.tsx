"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectDetails } from "@/components/projects/ProjectDetails";
import { PROJECTS } from "@/data/projects";
import { ProjectItem } from "@/types/project";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const latestProjects = PROJECTS.slice(0, 4);

  return (
    <section
      id="projects"
      className="border-b border-[#DFCFB5] bg-[#FBF6EC] py-14 sm:py-16"
    >
      <Container>
        <SectionHeading
          eyebrow="Featured Projects"
          title="A Selection of My Recent Work"
          subtitle="Full-stack systems, RESTful APIs, and AI-enabled applications built across modern web and database stacks."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {latestProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onViewDetails={setSelectedProject}
            />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-[#DFCFB5] bg-[#F5ECDC] px-6 py-3 text-sm font-medium text-[#1A1714] shadow-xs transition-colors duration-200 hover:border-[#A6752E] hover:text-[#A6752E]"
          >
            <span>View All Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>

      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
