import { ProjectItem } from "@/types/project";

export const PROJECTS: ProjectItem[] = [
  {
    id: "stayzo",
    title: "Stayzo",
    subtitle: "Automated Tenant & Property Intelligence System",
    year: "2026",
    description:
      "An AI-powered property rental platform featuring role-based access for tenants, property owners, and administrators, 360-degree virtual tours, real-time chat, and neighborhood intelligence.",
    highlights: [
      "Built a full-stack architecture using Next.js, TypeScript, Node.js, Express.js, and PostgreSQL with Prisma ORM.",
      "Implemented RESTful APIs, OTP authentication, role-based access control (RBAC), property verification, appointment scheduling, and AWS S3 file storage.",
      "Integrated real-time multilingual chat, real-time notifications, PayHere payment processing, AI-powered rental agreement generation via OpenAI API, and neighborhood intelligence using Google Maps, Geocoding, and Places APIs.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "AWS S3",
      "OpenAI API",
      "Google Maps API",
      "Tailwind CSS",
      "PayHere",
    ],
    image: "/images/projects/Stayzo.png",
    imageAlt: "Stayzo Automated Tenant and Property Intelligence System preview",
    repos: [
      {
        label: "Frontend",
        url: "https://github.com/Vishnnu2001/Stayzo_frontend",
      },
      {
        label: "Backend",
        url: "https://github.com/Vishnnu2001/Stayzo_backend",
      },
      {
        label: "Admin",
        url: "https://github.com/Vishnnu2001/Stayzo_admin",
      },
    ],
  },
  {
    id: "storix",
    title: "Storix",
    subtitle: "Full-Stack E-Commerce Platform",
    year: "2026",
    description:
      "A full-stack e-commerce web application supporting product management, ratings, comments, wishlists, shopping cart workflows, inventory tracking, and online checkout.",
    highlights: [
      "Developed a responsive storefront and management experience using React.js, TypeScript, Tailwind CSS, DaisyUI, and TanStack Query.",
      "Built RESTful APIs with Node.js, Express.js, PostgreSQL, and Drizzle ORM, integrating Clerk for secure user authentication.",
      "Integrated the PayHere payment gateway for online checkout and secure payment verification.",
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Drizzle ORM",
      "Tailwind CSS",
      "DaisyUI",
      "TanStack Query",
      "Clerk",
      "PayHere",
    ],
    image: "/images/projects/Storix.png",
    imageAlt: "Storix Full-Stack E-Commerce Platform preview",
    repos: [
      {
        label: "GitHub",
        url: "https://github.com/Vishnnu2001/Storix",
      },
    ],
  },
  {
    id: "garage-management",
    title: "Garage Management & Billing System",
    subtitle: "Operations, Inventory & Invoicing Platform",
    year: "2026",
    description:
      "A full-stack web application designed to manage garage operations, customer records, vehicle service histories, real-time spare parts inventory, and dynamic invoicing.",
    highlights: [
      "Built a React.js frontend connected to RESTful APIs powered by Python, Django, Django REST Framework, and MySQL.",
      "Implemented a dynamic billing and invoicing system with customizable tax rates, discounts, and print-ready invoices.",
      "Secured administrative and staff workflows using JWT authentication and Role-Based Access Control (RBAC).",
    ],
    technologies: [
      "React.js",
      "Python",
      "Django",
      "Django REST Framework",
      "MySQL",
      "JWT",
    ],
    image: "/images/projects/Garage Billing System.png",
    imageAlt: "Garage Management and Billing System preview",
    repos: [
      {
        label: "GitHub",
        url: "https://github.com/Vishnnu2001/garage-billing-system",
      },
    ],
  },
  {
    id: "trashroute",
    title: "TrashRoute",
    subtitle: "Waste Management & Route Optimization System",
    year: "2025",
    description:
      "A waste management platform connecting local communities with recycling industries through waste collection requests, interactive map visualization, and optimized route purchasing.",
    highlights: [
      "Developed role-based dashboards using React.js, Tailwind CSS, PHP, and MySQL.",
      "Integrated Mapbox API for interactive map visualization and waste collection route optimization.",
      "Implemented email-based OTP verification using PHPMailer, real-time notifications, and automated report generation.",
    ],
    technologies: [
      "React.js",
      "PHP",
      "MySQL",
      "Tailwind CSS",
      "Mapbox API",
      "PHPMailer",
    ],
    image: "/images/projects/Trashroute.png",
    imageAlt: "TrashRoute Waste Management System preview",
    repos: [
      {
        label: "Frontend",
        url: "https://github.com/Vishnnu2001/TrashRouteFrontend",
      },
      {
        label: "Backend",
        url: "https://github.com/Vishnnu2001/TrashRouteBackend",
      },
    ],
  },
];
