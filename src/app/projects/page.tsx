import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AllProjectsClient } from "@/components/projects/AllProjectsClient";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

export const metadata: Metadata = {
  title: "All Projects | Yogarajah Vishnnu",
  description:
    "Browse all full-stack web development, backend API, and AI-powered software projects built by Yogarajah Vishnnu.",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <AllProjectsClient />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
