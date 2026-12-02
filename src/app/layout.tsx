import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { MotionConfig } from "motion/react";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yogarajah Vishnnu | Computer Science Undergraduate & Full Stack Developer",
  description:
    "Personal portfolio of Yogarajah Vishnnu, a Computer Science and Technology undergraduate at Uva Wellassa University of Sri Lanka specializing in full-stack web development, RESTful APIs, and AI-powered applications.",
  keywords: [
    "Yogarajah Vishnnu",
    "Full Stack Developer",
    "Computer Science Undergraduate",
    "Software Engineer Portfolio",
    "Next.js",
    "TypeScript",
    "Sri Lanka",
  ],
  authors: [{ name: "Yogarajah Vishnnu" }],
  openGraph: {
    title: "Yogarajah Vishnnu | Full Stack Developer",
    description:
      "Computer Science and Technology undergraduate building scalable full-stack web applications, RESTful APIs, and AI-powered software solutions.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-[#F5ECDC] text-[#1A1714] antialiased selection:bg-[#A6752E]/20 selection:text-[#1A1714]">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
