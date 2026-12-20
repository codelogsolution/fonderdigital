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
    slug: "full-stack-developer",
    title: "Full Stack Developer",
    department: "Engineering",
    type: "Full-time · Remote (IST)",
    experience: "2+ years",
    location: "Remote — India",
    blurb:
      "Own web platforms end to end — React/Next.js frontends and Node.js APIs that clients rely on daily.",
    overview:
      "You will ship complete products: React + Next.js interfaces on the front, Node.js and Postgres on the back, wired together with clean architecture. We deploy weekly, so you will see your work in front of real users fast and own it through to production.",
    responsibilities: [
      "Build and ship React / Next.js interfaces from Figma to production",
      "Design and maintain Node.js / TypeScript APIs and data models in Postgres",
      "Integrate payments, auth, email, analytics and AI providers",
      "Own CI/CD, monitoring and incident response for every release",
      "Review code and raise the bar on performance and accessibility",
    ],
    skills: [
      "React & Next.js",
      "Node.js & TypeScript",
      "PostgreSQL & Prisma",
      "REST / GraphQL APIs",
      "Docker & CI/CD",
    ],
    status: "hiring",
  },
  {
    slug: "agentic-ai-developer",
    title: "Agentic AI Developer",
    department: "AI & Data",
    type: "Full-time · Remote (IST)",
    experience: "3+ years",
    location: "Remote — India / UK",
    blurb:
      "Build autonomous AI agents and workflow automations that handle real client work with human oversight.",
    overview:
      "We build production agentic systems: assistants and agents that plan, retrieve and act across business data, with evaluation sets and guardrails, not demos. You will own the full loop — from tool design and stateful workflows to evaluation and deployment.",
    responsibilities: [
      "Design agentic workflows with tool use, planning and state (LangGraph / LangChain)",
      "Build RAG backends: chunking, embeddings, Postgres + pgvector retrieval",
      "Define evaluation sets and monitor agent quality after launch",
      "Add human review paths, guardrails and cost/latency controls",
      "Ship integrations that connect agents to clients' real systems",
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
    title: "UX/UI Designer",
    department: "Design",
    type: "Full-time · Remote (IST)",
    experience: "3+ years",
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
    slug: "marketing-manager",
    title: "Marketing Manager",
    department: "Marketing",
    type: "Full-time · Remote (IST)",
    experience: "3+ years",
    location: "Remote — India",
    blurb:
      "Own growth campaigns end to end — strategy, paid and organic channels, and the reports clients act on.",
    overview:
      "You will plan and run multi-channel growth for AI and software clients: paid performance, funnels, analytics and creative. Small team, direct client exposure, and real ownership of pipeline — from strategy workshops to the final dashboard.",
    responsibilities: [
      "Plan and execute multi-channel campaigns (Meta, Google, LinkedIn)",
      "Build and optimize funnels, landing pages and tracking",
      "Own CRO experiments and conversion reporting for every account",
      "Set budgets, forecast spend and report results with honest limitations",
      "Collaborate with content, design and engineering teams on launches",
    ],
    skills: [
      "Performance Marketing",
      "Meta & Google Ads",
      "GA4 & Looker Studio",
      "CRO & A/B testing",
      "Funnel strategy",
    ],
    status: "hiring",
  },
  {
    slug: "social-media-manager",
    title: "Social Media Manager",
    department: "Marketing",
    type: "Full-time · Remote (IST)",
    experience: "3+ years",
    location: "Remote — India",
    blurb:
      "Plan and run social programs that turn audiences into customers across LinkedIn, Instagram and YouTube.",
    overview:
      "You will own the full social lifecycle for client brands: content systems, short-form video, community and reporting. Everything is measured — reach is the input, pipeline is the result.",
    responsibilities: [
      "Build content systems and calendars for multi-brand accounts",
      "Produce and schedule short-form video and native posts",
      "Grow communities with engagement, DMs and influencer collabs",
      "Report on follower quality and social-attributed conversions",
      "Stay ahead of platform shifts and test new formats fast",
    ],
    skills: [
      "LinkedIn & Instagram",
      "Short-form video (Reels / Shorts)",
      "Content strategy",
      "Community management",
      "Canva / CapCut",
    ],
    status: "hiring",
  },
  {
    slug: "seo-manager",
    title: "SEO Manager",
    department: "Marketing",
    type: "Full-time · Remote (IST)",
    experience: "3+ years",
    location: "Remote — India",
    blurb:
      "Drive compounding organic growth — technical SEO, content and authority that keeps clients on page one.",
    overview:
      "You will own organic growth for web and app products: technical health, search intent mapping, content programs and digital PR. We pair data with judgment — every recommendation is tied to a measurable outcome.",
    responsibilities: [
      "Run technical SEO: crawlability, Core Web Vitals, schema and indexing",
      "Map search intent into content roadmaps with measurable targets",
      "Build authority through digital PR and link systems",
      "Track rankings, traffic and conversions in Search Console + GA4",
      "Coach clients on sustainable SEO, not shortcuts",
    ],
    skills: [
      "Technical SEO",
      "Search intent & content strategy",
      "Ahrefs / SEMrush",
      "Google Search Console",
      "Digital PR",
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
