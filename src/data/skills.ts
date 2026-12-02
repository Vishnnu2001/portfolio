import { SkillCategoryMeta, SkillCategoryId, SkillItem } from "@/types/skill";

export const SKILL_FILTERS: { id: SkillCategoryId; label: string }[] = [
  { id: "all", label: "All Disciplines" },
  { id: "languages", label: "Languages" },
  { id: "frameworks", label: "Frameworks & Libraries" },
  { id: "tools", label: "Tools & Platforms" },
  { id: "design-database", label: "Design & Database" },
];

export const SKILL_CATEGORIES: SkillCategoryMeta[] = [
  {
    id: "languages",
    title: "Languages",
    subtitle: "Core programming and query languages used across backend, frontend, and systems coursework.",
  },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    subtitle: "Modern web frameworks, UI libraries, and server-side ecosystems for full-stack applications.",
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    subtitle: "Version control, cloud storage, authentication, payment, and third-party API platforms.",
  },
  {
    id: "design-database",
    title: "Design & Database",
    subtitle: "Relational databases, type-safe ORMs, and foundational web styling technologies.",
  },
];

export const SKILLS: SkillItem[] = [
  // Languages
  {
    id: "typescript",
    name: "TypeScript",
    description: "Type-safe application logic across Next.js, React, and Express.",
    category: "languages",
    iconKey: "typescript",
  },
  {
    id: "javascript",
    name: "JavaScript",
    description: "Interactive client-side behavior and asynchronous Node.js services.",
    category: "languages",
    iconKey: "javascript",
  },
  {
    id: "python",
    name: "Python",
    description: "Backend API development with Django and problem-solving.",
    category: "languages",
    iconKey: "python",
  },
  {
    id: "java",
    name: "Java",
    description: "Object-oriented programming, data structures, and algorithms.",
    category: "languages",
    iconKey: "java",
  },
  {
    id: "c",
    name: "C",
    description: "Foundational systems programming, memory, and algorithmic logic.",
    category: "languages",
    iconKey: "c",
  },
  {
    id: "php",
    name: "PHP",
    description: "Server-side web application logic and email verification flows.",
    category: "languages",
    iconKey: "php",
  },
  {
    id: "sql",
    name: "SQL",
    description: "Relational schema design, joins, indexing, and complex queries.",
    category: "languages",
    iconKey: "sql",
  },

  // Frameworks & Libraries
  {
    id: "nextjs",
    name: "Next.js",
    description: "App Router, server rendering, and production React applications.",
    category: "frameworks",
    iconKey: "nextjs",
  },
  {
    id: "react",
    name: "React.js",
    description: "Modular component architectures and responsive user interfaces.",
    category: "frameworks",
    iconKey: "react",
  },
  {
    id: "nodejs",
    name: "Node.js",
    description: "Scalable JavaScript runtime for backend services and APIs.",
    category: "frameworks",
    iconKey: "nodejs",
  },
  {
    id: "express",
    name: "Express.js",
    description: "RESTful API routing, middleware, and role-based access control.",
    category: "frameworks",
    iconKey: "express",
  },
  {
    id: "django",
    name: "Django & DRF",
    description: "Structured Python web backends and Django REST Framework APIs.",
    category: "frameworks",
    iconKey: "django",
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    description: "Utility-first styling for clean, responsive, consistent interfaces.",
    category: "frameworks",
    iconKey: "tailwindcss",
  },
  {
    id: "daisyui",
    name: "DaisyUI",
    description: "Accessible Tailwind CSS component primitives for rapid UI.",
    category: "frameworks",
    iconKey: "daisyui",
  },
  {
    id: "tanstack-query",
    name: "TanStack Query",
    description: "Server-state fetching, caching, and synchronization in React.",
    category: "frameworks",
    iconKey: "tanstack",
  },

  // Tools & Platforms
  {
    id: "git",
    name: "Git",
    description: "Branching, merging, and clean version history management.",
    category: "tools",
    iconKey: "git",
  },
  {
    id: "github",
    name: "GitHub",
    description: "Repository hosting, pull requests, and collaborative workflows.",
    category: "tools",
    iconKey: "github",
  },
  {
    id: "vscode",
    name: "VS Code",
    description: "Primary code editor for TypeScript, Python, and debugging.",
    category: "tools",
    iconKey: "vscode",
  },
  {
    id: "npm",
    name: "npm",
    description: "Package management and script orchestration for Node projects.",
    category: "tools",
    iconKey: "npm",
  },
  {
    id: "aws-s3",
    name: "AWS S3",
    description: "Cloud object storage for property media and application assets.",
    category: "tools",
    iconKey: "awss3",
  },
  {
    id: "openai",
    name: "OpenAI API",
    description: "AI-powered rental agreement generation and intelligent workflows.",
    category: "tools",
    iconKey: "openai",
  },
  {
    id: "clerk",
    name: "Clerk",
    description: "Secure user authentication and session management.",
    category: "tools",
    iconKey: "clerk",
  },
  {
    id: "jwt",
    name: "JWT & RBAC",
    description: "Token-based authentication and role-based access control.",
    category: "tools",
    iconKey: "jwt",
  },
  {
    id: "google-maps",
    name: "Google Maps API",
    description: "Geocoding, Places, and neighborhood intelligence integration.",
    category: "tools",
    iconKey: "googlemaps",
  },
  {
    id: "mapbox",
    name: "Mapbox API",
    description: "Interactive map visualization and waste route optimization.",
    category: "tools",
    iconKey: "mapbox",
  },
  {
    id: "payhere",
    name: "PayHere",
    description: "Sri Lankan payment gateway integration and checkout verification.",
    category: "tools",
    iconKey: "payhere",
  },

  // Design & Database
  {
    id: "postgresql",
    name: "PostgreSQL",
    description: "Production relational database for structured application data.",
    category: "design-database",
    iconKey: "postgresql",
  },
  {
    id: "mysql",
    name: "MySQL",
    description: "Reliable relational database for web and management systems.",
    category: "design-database",
    iconKey: "mysql",
  },
  {
    id: "prisma",
    name: "Prisma ORM",
    description: "Type-safe database modeling, migrations, and queries.",
    category: "design-database",
    iconKey: "prisma",
  },
  {
    id: "drizzle",
    name: "Drizzle ORM",
    description: "Lightweight, SQL-first TypeScript ORM for PostgreSQL.",
    category: "design-database",
    iconKey: "drizzle",
  },
  {
    id: "html5",
    name: "HTML5",
    description: "Semantic document structure and accessible web markup.",
    category: "design-database",
    iconKey: "html5",
  },
  {
    id: "css3",
    name: "CSS3",
    description: "Responsive layouts, custom properties, and refined typography.",
    category: "design-database",
    iconKey: "css3",
  },
];
