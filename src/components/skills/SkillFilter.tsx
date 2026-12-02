"use client";

import { SkillCategoryId } from "@/types/skill";
import { SKILL_FILTERS } from "@/data/skills";
import { cn } from "@/lib/utils";

interface SkillFilterProps {
  activeFilter: SkillCategoryId;
  onChange: (filter: SkillCategoryId) => void;
}

export function SkillFilter({ activeFilter, onChange }: SkillFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter skills by discipline"
      className="flex flex-wrap items-center justify-center gap-2.5"
    >
      {SKILL_FILTERS.map((filter) => {
        const isActive = activeFilter === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(filter.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm cursor-pointer",
              isActive
                ? "border-[#1A1714] bg-[#1A1714] text-[#F5ECDC] shadow-xs"
                : "border-[#DFCFB5] bg-[#FBF6EC] text-[#6E6254] hover:border-[#A6752E] hover:text-[#1A1714]"
            )}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
