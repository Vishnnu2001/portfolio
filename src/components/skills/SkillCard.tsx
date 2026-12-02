import {
  SiC,
  SiClerk,
  SiDaisyui,
  SiDjango,
  SiDrizzle,
  SiExpress,
  SiGit,
  SiGithub,
  SiGooglemaps,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMapbox,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiPhp,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiReactquery,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { FaAws, FaCss3Alt, FaJava } from "react-icons/fa";
import { Code2, CreditCard, Database, Sparkles } from "lucide-react";
import { IconType } from "react-icons";
import { SkillItem } from "@/types/skill";

const SKILL_ICONS: Record<string, IconType> = {
  typescript: SiTypescript,
  javascript: SiJavascript,
  python: SiPython,
  java: FaJava,
  c: SiC,
  php: SiPhp,
  nextjs: SiNextdotjs,
  react: SiReact,
  nodejs: SiNodedotjs,
  express: SiExpress,
  django: SiDjango,
  tailwindcss: SiTailwindcss,
  daisyui: SiDaisyui,
  tanstack: SiReactquery,
  git: SiGit,
  github: SiGithub,
  npm: SiNpm,
  awss3: FaAws,
  clerk: SiClerk,
  jwt: SiJsonwebtokens,
  googlemaps: SiGooglemaps,
  mapbox: SiMapbox,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  prisma: SiPrisma,
  drizzle: SiDrizzle,
  html5: SiHtml5,
  css3: FaCss3Alt,
};

const SKILL_ICON_COLORS: Record<string, string> = {
  typescript: "#3178C6",
  javascript: "#EAB308",
  python: "#3776AB",
  java: "#E76F00",
  c: "#00599C",
  php: "#777BB4",
  sql: "#00758F",
  nextjs: "#1A1714",
  react: "#149ECA",
  nodejs: "#339933",
  express: "#1A1714",
  django: "#092E20",
  tailwindcss: "#06B6D4",
  daisyui: "#1AD1A5",
  tanstack: "#FF4154",
  git: "#F05032",
  github: "#181717",
  vscode: "#007ACC",
  npm: "#CB3837",
  awss3: "#FF9900",
  openai: "#10A37F",
  clerk: "#6C47FF",
  jwt: "#D63AFF",
  googlemaps: "#4285F4",
  mapbox: "#4264FB",
  payhere: "#2563EB",
  postgresql: "#4169E1",
  mysql: "#4479A1",
  prisma: "#2D3748",
  drizzle: "#65A30D",
  html5: "#E34F26",
  css3: "#1572B6",
};

function renderSkillIcon(iconKey: string) {
  const Icon = SKILL_ICONS[iconKey];
  if (Icon) {
    return <Icon className="h-5 w-5" aria-hidden="true" />;
  }
  switch (iconKey) {
    case "sql":
      return <Database className="h-5 w-5" aria-hidden="true" />;
    case "openai":
      return <Sparkles className="h-5 w-5" aria-hidden="true" />;
    case "payhere":
      return <CreditCard className="h-5 w-5" aria-hidden="true" />;
    default:
      return <Code2 className="h-5 w-5" aria-hidden="true" />;
  }
}

interface SkillCardProps {
  skill: SkillItem;
}

export function SkillCard({ skill }: SkillCardProps) {
  const iconColor = SKILL_ICON_COLORS[skill.iconKey] ?? "#1A1714";

  return (
    <article className="group flex flex-col rounded-xl border border-[#DFCFB5] bg-[#FBF6EC] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A6752E] hover:shadow-md">
      <div className="flex items-center gap-3.5">
        <div
          style={{ color: iconColor }}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#DFCFB5] bg-[#F5ECDC] transition-colors duration-200 group-hover:border-[#A6752E]/50"
        >
          {renderSkillIcon(skill.iconKey)}
        </div>
        <h3 className="text-base font-semibold text-[#1A1714] transition-colors duration-200 group-hover:text-[#A6752E]">
          {skill.name}
        </h3>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[#6E6254]">
        {skill.description}
      </p>
    </article>
  );
}
