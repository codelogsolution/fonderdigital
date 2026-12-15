export type JobPost = {
  /** Slug used in the deep link: /career?job=<slug> */
  slug: string;
  title: string;
  department: string;
  type: string;
  experience: string;
  location: string;
  /** Short one-liner shown on the role card. */
  blurb: string;
  /** Full job description, rendered on the deep-linked page. */
  overview: string;
  responsibilities: string[];
  skills: string[];
  /** "hiring" = actively open; "general" = rolling / open application. */
  status: "hiring" | "general";
};

/**
 * Open roles. The client edits this file to add/remove postings.
 * Share a direct apply link from LinkedIn: https://www.fonderdigital.com/career?job=<slug>
 */
export const jobs: JobPost[] = [
  {
    slug: "frontend-developer",
    title: "Frontend Developer",
    department: "Engineering",
    type: "Full-time · Remote (IST)",
    experience: "2+ years",
    location: "Remote — India",
    blurb:
      "Build fast, polished interfaces for AI products, websites and apps our clients ship to real markets.",
    overview:
      "You will own interfaces end to end — from component architecture and state to performance budgets and accessibility. We ship Next.js and React products weekly, so you will see your work in front of real users within days, not months.",
    responsibilities: [
      "Build and maintain React / Next.js interfaces for client products",
      "Own performance, accessibility and responsive quality on every release",
      "Turn Figma designs into reusable, well-tested components",
      "Pair with backend and AI engineers on integrations and data flows",
      "Contribute to code review, tooling and team best practices",
    ],
    skills: [
      "React & Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "REST / GraphQL APIs",
      "Performance tuning",
    ],
    status: "hiring",
  },
  {
    slug: "backend-developer",
    title: "Backend Developer",
    department: "Engineering",
    type: "Full-time · Remote (IST)",
    experience: "2+ years",
    location: "Remote — India",
    blurb:
      "Design the APIs, data models and automation that power the products our clients depend on.",
    overview:
      "You will build the backend of web platforms and AI products: Node.js services, Postgres data models, integrations and the automation that keeps client products reliable. You will make architecture decisions with real ownership, backed by our senior team.",
    responsibilities: [
      "Design and build REST APIs with Node.js / TypeScript",
      "Model data in Postgres with Prisma and keep schemas clean",
      "Build integrations: payments, email, auth, analytics and AI providers",
      "Own deploys: CI/CD, monitoring and incident response",
      "Set up billing, onboarding and other product back-office flows",
    ],
    skills: [
      "Node.js & TypeScript",
      "PostgreSQL & Prisma",
      "REST API design",
      "Docker & CI/CD",
      "Auth & payments",
      "AI / LLM APIs",
    ],
    status: "hiring",
  },
  {
    slug: "ai-engineer",
    title: "AI Engineer",
    department: "AI & Data",
    type: "Full-time · Remote (IST)",
    experience: "3+ years or strong portfolio",
    location: "Remote — India / UK",
    blurb:
      "Ship real AI features: grounded assistants, RAG pipelines and workflow automations clients actually use.",
    overview:
      "We build production AI — retrieval-augmented assistants, agentic workflows and automations wired into business data. You will work from evaluation design to deployment, with human review paths, not demos.",
    responsibilities: [
      "Build RAG assistants over client knowledge with citations and guardrails",
      "Design evaluation sets and monitor answer quality after launch",
      "Integrate LLMs (OpenAI / Anthropic) into product workflows",
      "Chunk, embed and index documents with Postgres + pgvector",
      "Document what works, what fails and why — every release",
    ],
    skills: [
      "Python / TypeScript",
      "LangChain / LangGraph",
      "RAG & embeddings",
      "Postgres + pgvector",
      "LLM evaluation",
      "API design",
    ],
    status: "hiring",
  },
  {
    slug: "ui-ux-designer",
    title: "UI/UX Designer",
    department: "Design",
    type: "Full-time · Remote (IST)",
    experience: "2+ years",
    location: "Remote — India",
    blurb:
      "Design interfaces, brand systems and product flows that feel considered, not templated.",
    overview:
      "You will own design for websites, apps and dashboards: research, flows, high-fidelity UI in Figma, and the systems that keep products consistent. Your work goes straight to development with our engineers, so feedback loops are short and real.",
    responsibilities: [
      "Design marketing sites, product UI and dashboards in Figma",
      "Build and maintain design systems: tokens, components, patterns",
      "Run quick usability checks and iterate on real user feedback",
      "Collaborate daily with developers to ship pixel-accurate builds",
      "Support brand and content design across client products",
    ],
    skills: [
      "Figma",
      "Design systems",
      "Interaction design",
      "Prototyping",
      "Content-aware layout",
      "Web & mobile",
    ],
    status: "hiring",
  },
  {
    slug: "general-application",
    title: "Open Application",
    department: "Any department",
    type: "Full-time · Remote (IST)",
    experience: "Varies",
    location: "Remote — India / UK / US",
    blurb:
      "Don't see your exact role? Tell us who you are and what you build — we review every application personally.",
    overview:
      "We are a small, senior team and we hire for fit as much as for title. If you are a strong writer, marketer, QA engineer, DevOps engineer or something else — send your CV and a short note about the work you are proudest of.",
    responsibilities: [
      "Share your CV and a short note on the work you are proudest of",
      "Mention the role or function you are aiming for",
      "Include links to anything public: portfolio, GitHub, LinkedIn",
    ],
    skills: ["CV", "Portfolio / links", "Short cover note"],
    status: "general",
  },
];

export function getJob(slug: string | null | undefined): JobPost | undefined {
  return jobs.find((job) => job.slug === slug);
}

/** Curated roles offered in the application form's Designation dropdown. */
const curatedRoles = [
  "Software Developer (Frontend)",
  "Software Developer (Backend)",
  "GenAI Engineer",
  "Full Stack Developer",
  "GenAI / RAG Engineer",
  "Agentic AI Developer",
  "Node.js (Express) Developer",
  "React Developer",
  "React Native Developer",
  "Mobile App Developer (React Native / Flutter)",
  "Android Developer",
  "iOS Developer",
  "Python Developer",
  "Angular Developer",
  "Web Designing",
  "Web Development",
  "Laravel Framework Developer",
];

/** Designation choices: curated roles + active postings, deduped. */
export const designationOptions: string[] = [
  ...new Set([
    ...curatedRoles,
    ...jobs.map((job) => job.title),
    "Other / Open application",
  ]),
];

/** Relevant-experience screening options (years, 1–10). */
export const relevantExperienceOptions: string[] = Array.from(
  { length: 10 },
  (_, i) => `${i + 1} year${i === 0 ? "" : "s"}`,
);
