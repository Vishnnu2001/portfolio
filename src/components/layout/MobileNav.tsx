"use client";

import { useEffect } from "react";
import { Download, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";
import { PERSONAL_INFO } from "@/data/personal";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
}

export function MobileNav({ isOpen, onClose, activeSection }: MobileNavProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <div
        className="fixed inset-0 bg-[#1A1714]/40 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <nav className="fixed right-0 top-0 flex h-full w-72 max-w-[85vw] flex-col border-l border-[#DFCFB5] bg-[#F5ECDC] p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-[#DFCFB5] pb-4">
          <span className="font-serif text-lg font-semibold text-[#1A1714]">
            <span className="text-[#A6752E]">{PERSONAL_INFO.monogram}</span>{" "}
            {PERSONAL_INFO.shortName}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-[#DFCFB5] bg-[#FBF6EC] text-[#1A1714] hover:border-[#A6752E] hover:text-[#A6752E] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ul className="mt-6 flex flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "block rounded-md px-3.5 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-[#FBF6EC] text-[#A6752E] border border-[#DFCFB5]"
                      : "text-[#1A1714] hover:bg-[#FBF6EC] hover:text-[#A6752E]"
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-auto border-t border-[#DFCFB5] pt-5">
          <a
            href={PERSONAL_INFO.cvPath}
            download={PERSONAL_INFO.cvFileName}
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-[#1A1714] px-4 py-2.5 text-sm font-medium text-[#F5ECDC] transition-colors hover:bg-[#2C2A27]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download CV
          </a>
        </div>
      </nav>
    </div>
  );
}
