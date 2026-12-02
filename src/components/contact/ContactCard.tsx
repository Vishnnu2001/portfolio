import { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

interface ContactCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

export function ContactCard({
  icon,
  label,
  value,
  href,
  external = false,
}: ContactCardProps) {
  const content = (
    <div className="group flex items-center justify-between gap-4 rounded-xl border border-[#DFCFB5] bg-[#FBF6EC] p-4 transition-all duration-200 hover:border-[#A6752E] hover:shadow-sm">
      <div className="flex items-center gap-4 min-w-0">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#DFCFB5] bg-[#F5ECDC] text-[#A6752E] transition-colors group-hover:border-[#A6752E]/50">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider text-[#6E6254]">
            {label}
          </p>
          <p className="mt-0.5 truncate text-sm font-medium text-[#1A1714] transition-colors group-hover:text-[#A6752E]">
            {value}
          </p>
        </div>
      </div>
      {href && (
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-[#6E6254] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A6752E]"
          aria-hidden="true"
        />
      )}
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="block rounded-xl"
      >
        {content}
      </a>
    );
  }

  return content;
}
