export type SkillCategoryId =
  | "all"
  | "languages"
  | "frameworks"
  | "tools"
  | "design-database";

export interface SkillItem {
  id: string;
  name: string;
  description: string;
  category: Exclude<SkillCategoryId, "all">;
  iconKey: string;
}

export interface SkillCategoryMeta {
  id: Exclude<SkillCategoryId, "all">;
  title: string;
  subtitle: string;
}
