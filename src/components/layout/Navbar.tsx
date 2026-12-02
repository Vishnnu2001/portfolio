"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Download, Menu } from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";
import { PERSONAL_INFO } from "@/data/personal";
import { Container } from "@/components/ui/Container";
import { MobileNav } from "@/components/layout/MobileNav";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateActiveSection = () => {
      setScrolled(window.scrollY > 12);

      const sectionIds = NAV_ITEMS.map((item) => item.id);
      const hasHomeSections = sectionIds.some((id) => document.getElementById(id));
      if (!hasHomeSections) {
        setActiveSection("projects");
        return;
      }

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (isAtBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 140) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b transition-colors duration-200",
          scrolled
            ? "border-[#DFCFB5] bg-[#F5ECDC]/95 backdrop-blur-xs"
            : "border-transparent bg-[#F5ECDC]"
        )}
      >
        <Container>
          <div className="flex h-16 items-center justify-between sm:h-20">
            <Link
              href="/#home"
              className="flex items-center gap-2.5 text-[#1A1714] transition-opacity hover:opacity-85"
            >
              <span className="font-serif text-xl font-bold tracking-tight text-[#A6752E]">
                {PERSONAL_INFO.monogram}
              </span>
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1A1714]">
                {PERSONAL_INFO.shortName}
              </span>
            </Link>

            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setActiveSection(item.id)}
                    className={cn(
                      "relative py-1.5 text-sm font-medium transition-colors duration-300 ease-out",
                      isActive
                        ? "text-[#1A1714]"
                        : "text-[#6E6254] hover:text-[#1A1714]"
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#A6752E]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.cvPath}
                download={PERSONAL_INFO.cvFileName}
                className="hidden sm:inline-flex items-center gap-2 rounded-md bg-[#1A1714] px-4 py-2 text-xs font-medium text-[#F5ECDC] transition-colors duration-200 hover:bg-[#2C2A27]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download CV
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-[#DFCFB5] bg-[#FBF6EC] text-[#1A1714] transition-colors hover:border-[#A6752E] hover:text-[#A6752E] md:hidden cursor-pointer"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileNav
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
}
