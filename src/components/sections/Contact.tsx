import { Briefcase, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { Container } from "@/components/ui/Container";
import { ContactCard } from "@/components/contact/ContactCard";
import { PERSONAL_INFO } from "@/data/personal";

export function Contact() {
  return (
    <section id="contact" className="bg-[#F5ECDC] py-14 sm:py-16">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A6752E]">
              Get In Touch
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1A1714] sm:text-4xl">
              Let&apos;s Connect
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#6E6254]">
              I am currently seeking Software Engineering Internship and
              full-stack development opportunities. Feel free to reach out
              directly via email or connect with me on LinkedIn and GitHub.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <ContactCard
              icon={<Mail className="h-5 w-5" aria-hidden="true" />}
              label="Email"
              value={PERSONAL_INFO.email}
              href={`mailto:${PERSONAL_INFO.email}`}
            />
            <ContactCard
              icon={<FaLinkedinIn className="h-5 w-5" aria-hidden="true" />}
              label="LinkedIn"
              value="Connect on LinkedIn"
              href={PERSONAL_INFO.social.linkedin}
              external
            />
            <ContactCard
              icon={<FaGithub className="h-5 w-5" aria-hidden="true" />}
              label="GitHub"
              value="View GitHub Repositories"
              href={PERSONAL_INFO.social.github}
              external
            />
            <ContactCard
              icon={<FaWhatsapp className="h-5 w-5" aria-hidden="true" />}
              label="WhatsApp"
              value={PERSONAL_INFO.whatsapp}
              href={PERSONAL_INFO.whatsappUrl}
              external
            />
            <div className="sm:col-span-2">
              <ContactCard
                icon={<Briefcase className="h-5 w-5" aria-hidden="true" />}
                label="Availability"
                value={PERSONAL_INFO.availability}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
