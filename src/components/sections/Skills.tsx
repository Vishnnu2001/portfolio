"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillFilter } from "@/components/skills/SkillFilter";
import { SkillCategory } from "@/components/skills/SkillCategory";
import { SKILL_CATEGORIES, SKILLS } from "@/data/skills";
import { SkillCategoryId } from "@/types/skill";

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<SkillCategoryId>("all");

  const visibleCategories =
    activeFilter === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section
      id="skills"
      className="border-b border-[#DFCFB5] bg-[#F5ECDC] py-14 sm:py-16"
    >
      <Container>
        <SectionHeading
          eyebrow="Skills & Tools"
          title="Technologies I Work With"
          subtitle="A focused overview of the languages, frameworks, tools, and databases I use to build full-stack web applications."
        />

        <div className="mt-10">
          <SkillFilter
            activeFilter={activeFilter}
            onChange={setActiveFilter}
          />
        </div>

        <div className="mt-12 space-y-12">
          {visibleCategories.map((category) => {
            const categorySkills = SKILLS.filter(
              (skill) => skill.category === category.id
            );
            return (
              <SkillCategory
                key={category.id}
                category={category}
                skills={categorySkills}
              />
            );
          })}
        </div>
      </Container>
    </section>
  );
}
