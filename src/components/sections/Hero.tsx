"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Download } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { PERSONAL_INFO } from "@/data/personal";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#DFCFB5] bg-[#F5ECDC]"
    >
      <Container>
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-col justify-center pt-6 pb-4 sm:pt-8 lg:col-span-6 lg:py-10"
          >
            <span className="inline-flex w-fit self-start items-center rounded-full border border-[#DFCFB5] bg-[#FBF6EC] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A6752E]">
              {PERSONAL_INFO.heroLabel}
            </span>

            <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#1A1714] sm:text-5xl lg:text-[3.5rem]">
              I Design. I Code.{" "}
              <span className="block text-[#A6752E]">
                I Build Digital Experiences.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#6E6254]">
              {PERSONAL_INFO.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button href="#projects" variant="primary" size="lg">
                <span>View My Work</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                href={PERSONAL_INFO.cvPath}
                download={PERSONAL_INFO.cvFileName}
                variant="secondary"
                size="lg"
              >
                <Download className="h-4 w-4 text-[#A6752E]" aria-hidden="true" />
                <span>Download CV</span>
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-5">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6E6254]">
                Let&apos;s Connect
              </span>
              <span className="h-px w-8 bg-[#DFCFB5]" aria-hidden="true" />
              <SocialLinks variant="light" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="relative mx-auto flex min-h-[400px] w-full max-w-lg items-end justify-center sm:min-h-[460px] lg:col-span-6 lg:min-h-[530px] lg:max-w-none"
          >
            {/* Soft circular backdrop & subtle outer ring inspired by the reference template */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-1/2 aspect-square w-[84%] max-w-[440px] -translate-x-1/2 rounded-full bg-[#E4D3B6]/85"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-1/2 aspect-square w-[94%] max-w-[490px] -translate-x-1/2 rounded-full border border-[#DFCFB5]/90"
            />

            <div className="relative z-10 h-[400px] w-full sm:h-[460px] lg:h-full lg:min-h-[530px]">
              <Image
                src={PERSONAL_INFO.profileImage}
                alt={`${PERSONAL_INFO.name} portrait`}
                fill
                priority
                sizes="(max-width: 1024px) 512px, 600px"
                className="origin-bottom scale-[1.16] object-contain object-bottom"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
