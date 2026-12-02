import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/personal";
import { cn } from "@/lib/utils";

interface SocialLinksProps {
  variant?: "light" | "dark";
  className?: string;
}

export function SocialLinks({ variant = "light", className }: SocialLinksProps) {
  const itemClasses =
    variant === "light"
      ? "border-[#DFCFB5] bg-[#FBF6EC] text-[#1A1714] hover:border-[#A6752E] hover:text-[#A6752E]"
      : "border-[#2E2B27] bg-[#211F1C] text-[#F5ECDC] hover:border-[#A6752E] hover:text-[#A6752E]";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <a
        href={PERSONAL_INFO.social.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-200",
          itemClasses
        )}
      >
        <FaGithub className="h-4 w-4" aria-hidden="true" />
      </a>
      <a
        href={PERSONAL_INFO.social.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-200",
          itemClasses
        )}
      >
        <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
      </a>
      <a
        href={PERSONAL_INFO.social.email}
        aria-label={`Send email to ${PERSONAL_INFO.email}`}
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-200",
          itemClasses
        )}
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}
