import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { PERSONAL_INFO } from "@/data/personal";

export function About() {
  return (
    <section
      id="about"
      className="border-b border-[#DFCFB5] bg-[#FBF6EC] py-14 sm:py-16"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="relative mx-auto w-full max-w-md lg:col-span-5">
            <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-2xl border border-[#DFCFB5] bg-[#F5ECDC] shadow-sm">
              <Image
                src={PERSONAL_INFO.aboutImage}
                alt={`${PERSONAL_INFO.name} profile photograph placeholder`}
                fill
                sizes="(max-width: 1024px) 400px, 440px"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-4 left-6 rounded-xl border border-[#DFCFB5] bg-[#FBF6EC] px-5 py-2.5 shadow-sm">
              <p className="font-serif text-lg italic text-[#A6752E]">
                Y. Vishnnu
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A6752E]">
              {PERSONAL_INFO.about.eyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold leading-snug tracking-tight text-[#1A1714] sm:text-4xl">
              {PERSONAL_INFO.about.heading}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#6E6254] sm:text-base">
              {PERSONAL_INFO.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {PERSONAL_INFO.about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#DFCFB5] bg-[#F5ECDC] px-5 py-5"
                >
                  <p
                    className={`font-serif text-3xl font-bold tracking-tight ${
                      item.accent ? "text-[#A6752E]" : "text-[#1A1714]"
                    }`}
                  >
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#6E6254]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
