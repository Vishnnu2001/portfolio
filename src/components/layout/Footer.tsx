import { Container } from "@/components/ui/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { NAV_ITEMS } from "@/data/navigation";
import { PERSONAL_INFO } from "@/data/personal";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1714] text-[#F5ECDC]">
      <Container className="py-10 sm:py-12">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="font-serif text-2xl font-bold text-[#A6752E]">
                {PERSONAL_INFO.monogram}
              </span>
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F5ECDC]">
                {PERSONAL_INFO.name}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A8A095]">
              {PERSONAL_INFO.footerDescription}
            </p>
            <SocialLinks variant="dark" className="mt-6" />
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A6752E]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-[#CFC8BE] transition-colors hover:text-[#A6752E]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A6752E]">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CFC8BE]">
              <li>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="transition-colors hover:text-[#A6752E]"
                >
                  {PERSONAL_INFO.email}
                </a>
              </li>
              <li>{PERSONAL_INFO.location}</li>
              <li className="text-[#A8A095]">{PERSONAL_INFO.availability}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#2E2B27] pt-8 text-xs text-[#A8A095] sm:flex-row">
          <p>
            &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript &amp; Tailwind CSS</p>
        </div>
      </Container>
    </footer>
  );
}
