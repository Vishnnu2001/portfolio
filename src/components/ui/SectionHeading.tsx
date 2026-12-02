import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "text-left",
        className
      )}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A6752E]">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1A1714] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[#6E6254]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
