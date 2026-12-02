import { SkillCategoryMeta, SkillItem } from "@/types/skill";
import { SkillCard } from "@/components/skills/SkillCard";

interface SkillCategoryProps {
  category: SkillCategoryMeta;
  skills: SkillItem[];
}

export function SkillCategory({ category, skills }: SkillCategoryProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 border-b border-[#DFCFB5] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-[#1A1714]">
            {category.title}
          </h3>
          <p className="mt-1 text-sm text-[#6E6254]">{category.subtitle}</p>
        </div>
        <span className="inline-flex w-fit items-center rounded-full border border-[#DFCFB5] bg-[#FBF6EC] px-3 py-1 text-xs font-medium text-[#A6752E]">
          {skills.length} {skills.length === 1 ? "Technology" : "Technologies"}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((skill) => (
          <SkillCard key={skill.id} skill={skill} />
        ))}
      </div>
    </div>
  );
}
