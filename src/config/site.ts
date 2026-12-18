import {
  Bot,
  Code,
  Code2,
  Compass,
  Database,
  FileText,
  Flame,
  LayoutTemplate,
  MonitorSmartphone,
  Palette,
  PenTool,
  Radio,
  Server,
  Sparkles,
  TrendingUp,
  Type,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type Stat = { value: string; label: string };

export type NavItem = { label: string; href: string };

export const serviceAreas = [
  { city: "Dallas", region: "Texas", country: "United States" },
  { city: "Austin", region: "Texas", country: "United States" },
  { city: "Atlanta", region: "Georgia", country: "United States" },
  { city: "London", region: "England", country: "United Kingdom" },
  { city: "Manchester", region: "England", country: "United Kingdom" },
  { city: "Birmingham", region: "England", country: "United Kingdom" },
] as const;

export const siteConfig = {
  name: "Fonder Digital",
  tagline: "AI, Web & App Development, SEO & Digital Marketing",
  description:
    "Fonder Digital provides AI assistant development, website and app development, SEO, digital marketing, branding, and UI/UX design for businesses in the US and UK.",
  url: "https://www.fonderdigital.com",
  infoEmail: "info@fonderdigital.com",
  supportEmail: "support@fonderdigital.com",
  whatsappNumber: "9900014600",
  googleBookingUrl:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3sDDmjbjrOSkXDFtdxbTRwZRFvNgWpwosiysG4rIj5Hhu-StJsDe6f_nrzGX8wWSLhp1hBw6bn",
  location: "",
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Technology", href: "/technology" },
    { label: "Work", href: "/work" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  footerNav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Contact", href: "/contact" },
    { label: "Career", href: "/career" },
  ] satisfies NavItem[],
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/fonder-digital",
      icon: "linkedin",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/fonderdigital",
      icon: "instagram",
    },
    {
      label: "Bluesky",
      href: "https://bsky.app/profile/fonderdigital.bsky.social",
      icon: "bsky",
    },
  ] as SocialLink[],
  footerServices: [
    { label: "AI Development", href: "/services/ai-development" },
    { label: "Web Development", href: "/services/web-dev" },
    { label: "App Development", href: "/services/app-dev" },
    { label: "SEO", href: "/services/seo" },
    { label: "Marketing", href: "/services/marketing" },
    { label: "Copywriting", href: "/services/content" },
    { label: "Branding", href: "/services/branding" },
  ] satisfies NavItem[],
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "linkedin" | "instagram" | "bsky";
};

export type HeroSlide = {
  word: string;
  long: string;
  tagline: string;
  service: string;
  href: string;
  stat: string;
  caption: string;
  blurb?: string;
  label?: string;
  icon: LucideIcon;
};

export const heroSlides: HeroSlide[] = [
  {
    word: "AI products",
    long: "AI-enabled products",
    tagline: "planned around real business workflows.",
    service: "AI Development",
    href: "/services/ai-development",
    stat: "Use-case led",
    caption: "human-reviewed delivery",
    blurb:
      "Plan AI assistants, product features, and workflow integrations around approved data, useful safeguards, and the people who use them.",
    label: "AI Development",
    icon: Flame,
  },
  {
    word: "websites",
    long: "conversion-focused websites",
    tagline: "built around your business goals.",
    service: "Web Development",
    href: "/services/web-dev",
    stat: "Custom-built",
    caption: "for your goals",
    blurb:
      "Fonder Digital builds fast, conversion-focused websites designed to help visitors understand your offer and take a clear next step.",
    label: "Websites",
    icon: LayoutTemplate,
  },
  {
    word: "apps",
    long: "beautiful mobile apps",
    tagline: "your customers love to use.",
    service: "App Development",
    href: "/services/app-dev",
    stat: "iOS + Android",
    caption: "cross-platform builds",
    blurb:
      "Plan and build iOS and Android apps with a cross-platform or native stack chosen for the product.",
    label: "Apps",
    icon: MonitorSmartphone,
  },
  {
    word: "rankings",
    long: "search visibility",
    tagline: "built to improve discoverability over time.",
    service: "SEO",
    href: "/services/seo",
    stat: "Search-led",
    caption: "growth strategy",
    blurb:
      "Technical and content SEO focused on crawlability, useful pages, and measurement. Search visibility and results depend on your market and search engines.",
    label: "SEO",
    icon: Compass,
  },
  {
    word: "campaigns",
    long: "growth campaigns",
    tagline: "planned around your audience and goals.",
    service: "Social Marketing",
    href: "/services/marketing",
    stat: "Full-funnel",
    caption: "campaign planning",
    blurb:
      "Full-funnel campaigns across paid search, social, and email, planned around your audience and business goals.",
    label: "Marketing",
    icon: Radio,
  },
  {
    word: "brands",
    long: "distinctive brand identities",
    tagline: "grounded in your business and audience.",
    service: "Branding",
    href: "/services/branding",
    stat: "Distinctive",
    caption: "brand identities",
    blurb:
      "Brand foundations — visual identity, voice and design system — built to stand out and last.",
    label: "Branding",
    icon: PenTool,
  },
  {
    word: "interfaces",
    long: "clear digital interfaces",
    tagline: "designed around user needs.",
    service: "UI/UX Design",
    href: "/services/branding",
    stat: "User-centered",
    caption: "digital experiences",
    blurb:
      "Interfaces and prototypes designed for clarity, with usability testing available when included in the project scope.",
    label: "Design",
    icon: Type,
  },
  {
    word: "content",
    long: "useful digital content",
    tagline: "planned for readers and search intent.",
    service: "Content Writing",
    href: "/services/content",
    stat: "Useful",
    caption: "search-ready content",
    blurb:
      "Content strategy, SEO copy, and long-form writing shaped around your audience, subject matter, and search intent. Rankings and inquiries are not guaranteed.",
    label: "Content",
    icon: Type,
  },
];

export type ServicePage = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  h1?: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  fitFor: string[];
  features: string[];
  stats: Stat[];
  process: ProcessStep[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "ai-development",
    title: "AI Development",
    tagline:
      "Grounded chatbots and AI workflows, built around your business data.",
    description:
      "Plan and build retrieval-augmented assistants and AI product features with an architecture scoped to your data, workflow, and review needs. Example technologies can include Python, FastAPI, LangChain, LangGraph, embeddings, chunking, PostgreSQL, and pgvector; the final stack depends on the project.",
    icon: Flame,
    image: "/images/ai-network-poster.jpg",
    imageAlt: "Abstract copper data network used as an AI visual",
    fitFor: [
      "Your team needs answers grounded in approved internal documents or business content.",
      "You want to explore an AI assistant with clear source references and a useful fallback path.",
      "You need an AI feature or workflow that can be reviewed before it takes an action.",
    ],
    features: [
      "Knowledge ingestion, document parsing, chunking, metadata, and embedding strategy",
      "Retrieval-augmented generation using approved sources, with citations or source context where appropriate",
      "Python and FastAPI endpoints for a web or app experience, with authentication and request boundaries scoped to the project",
      "LangChain components for retrieval and model workflows; LangGraph when stateful routing, retries, or human handoffs are useful",
      "PostgreSQL with pgvector or another suitable vector store, chosen around data, scale, and operational needs",
      "Evaluation examples, fallback behavior, privacy review, and monitoring planned before production release",
    ],
    stats: [
      { value: "RAG", label: "retrieve from approved knowledge" },
      { value: "FastAPI", label: "serve scoped application endpoints" },
      {
        value: "LangGraph",
        label: "orchestrate stateful workflows when useful",
      },
    ],
    process: [
      {
        step: "Discover",
        title: "Choose a real, bounded use case",
        description:
          "Map users, questions, source material, data permissions, failure risks, and the actions an assistant should never take. Agree the initial scope and evaluation examples before selecting models.",
      },
      {
        step: "Prepare knowledge",
        title: "Make approved content retrievable",
        description:
          "Parse the selected documents, split them into meaningful chunks, attach useful metadata, create embeddings, and store them in PostgreSQL with pgvector or another suitable retrieval system.",
      },
      {
        step: "Build the assistant",
        title: "Connect retrieval, generation, and controls",
        description:
          "Expose a project-scoped API with FastAPI. Compose retrieval and model calls with LangChain; use LangGraph when the workflow needs stateful routing, retries, or human handoffs are useful.",
      },
      {
        step: "Evaluate & release",
        title: "Test answers and failure paths before launch",
        description:
          "Review source relevance, answer quality, refusals, privacy boundaries, latency, and cost against agreed examples. Fix and retest issues, then release through the project's approved hosting and CI/CD process.",
      },
    ],
  },
  {
    slug: "web-dev",
    title: "Web Development",
    tagline: "Fast, purpose-built websites and web platforms.",
    description:
      "From React interfaces to full Next.js websites and platforms, we take the work from requirements and architecture through component-based development, QA, and a controlled production release.",
    h1: "Scalable Web Application Development",
    icon: LayoutTemplate,
    image: "/images/photo-1461749280684.webp",
    imageAlt: "Developer writing code across dual monitors",
    fitFor: [
      "Your current website is slow, hard to update, or not turning visits into inquiries.",
      "You are launching a new digital product and need a strong technical foundation.",
      "Your business needs a site that connects content, commerce, and useful integrations.",
    ],
    features: [
      "React for interactive interfaces; Next.js when routing, server rendering, or full-stack features fit the project",
      "Feature-based architecture with reusable, documented components",
      "Lazy loading, code splitting, and image, font, and bundle optimization where they improve the experience",
      "Developer unit tests plus QA integration, browser, and regression checks with a fix-and-retest cycle",
      "GitHub pull requests and CI/CD checks before a controlled production release",
      "AI-assisted scaffolding, debugging, and test generation when useful, reviewed by developers",
      "Docker for backend services or repeatable environments when useful; it is not required for a web frontend",
    ],
    stats: [
      { value: "React + Next.js", label: "selected for the project needs" },
      { value: "Reusable", label: "features and UI components" },
      { value: "CI/CD", label: "checks and controlled releases" },
    ],
    process: [
      {
        step: "Discovery",
        title: "Define the product and scope",
        description:
          "Clarify users, content, features, integrations, constraints, and success measures. For an existing site, review the current codebase and performance before recommending what to keep or change.",
      },
      {
        step: "Architecture",
        title: "Choose the right web foundation",
        description:
          "Plan the information architecture, React or Next.js approach, data flow, integrations, hosting, environments, and acceptance criteria before implementation.",
      },
      {
        step: "Build",
        title: "Develop in clear feature slices",
        description:
          "Build responsive pages and reusable components by feature. Add only the code each route needs, with lazy loading and code splitting where they improve loading and interaction.",
      },
      {
        step: "QA & release",
        title: "Test, fix, review, and release",
        description:
          "Developers run unit tests; QA checks integrations, browsers, devices, and acceptance criteria. Log issues, fix them, and retest before changes move through GitHub review and CI/CD to production.",
      },
    ],
  },
  {
    slug: "app-dev",
    title: "App Development",
    tagline: "Mobile apps built for the platforms your product needs.",
    description:
      "We plan and build Android and iOS apps from requirements through production release. React Native with TypeScript/JavaScript is a common cross-platform choice; Flutter with Dart or native Kotlin and Swift may fit better when the product calls for them.",
    h1: "Mobile App Development for iOS and Android",
    icon: MonitorSmartphone,
    image: "/images/photo-1512941937669.webp",
    imageAlt: "Mobile application displayed on screen",
    fitFor: [
      "You have a mobile product idea and want to validate it before committing to a full build.",
      "Your customers or team would benefit from a focused iOS and Android experience.",
      "Your existing app needs a better release process, analytics, or user experience.",
    ],
    features: [
      "Stack selection: React Native + TypeScript/JavaScript, Flutter + Dart, or native Android Kotlin and iOS Swift",
      "Feature-based app structure, shared design tokens, and reusable components",
      "On-demand screen and module loading, with startup, bundle, image, memory, and network optimization",
      "Developer unit tests plus QA unit, integration, device, and regression testing",
      "Feedback and bug cycle: record issues, fix, retest, and get acceptance before release",
      "GitHub reviews and CI/CD for repeatable builds, checks, signing, and store-submission workflows",
      "Android Studio and Xcode for platform-specific development, device testing, and release builds",
      "AI-assisted coding, debugging, or test generation where useful, with developer and QA review",
      "Docker for API/backend services or repeatable pipeline environments when needed—not for packaging store apps",
    ],
    stats: [
      { value: "React Native", label: "common cross-platform choice" },
      {
        value: "Flutter or native",
        label: "when the requirements call for it",
      },
      { value: "QA → CI/CD", label: "tested release workflow" },
    ],
    process: [
      {
        step: "Discovery",
        title: "Turn the idea into a feature plan",
        description:
          "Map users, core journeys, feature requirements, target devices, integrations, risks, and a sensible first release. Prioritize the backlog before build work starts.",
      },
      {
        step: "Architecture",
        title: "Choose the stack and app structure",
        description:
          "Use React Native for many shared iOS and Android builds; consider Flutter or native Kotlin/Swift when platform needs, existing code, or product constraints support that choice. Plan APIs, data, security, and release environments.",
      },
      {
        step: "Implementation",
        title: "Build features from reusable pieces",
        description:
          "Implement screens in feature-based modules with reusable components. Load heavy screens and modules on demand where supported, and optimize startup time, rendering, assets, memory use, and network requests.",
      },
      {
        step: "QA & feedback",
        title: "Fix, retest, and refine before release",
        description:
          "Developers run unit tests; QA verifies unit and integration behavior across target devices and checks the agreed features. Log bugs and feedback, send fixes back through QA, and repeat until acceptance criteria pass.",
      },
      {
        step: "Release",
        title: "Automate App Store and Play Store delivery",
        description:
          "Use GitHub branches and pull requests, merge to main after review and automated checks pass, then let CI/CD create and sign Android and iOS builds and upload them to Google Play Console and App Store Connect when configured. Google and Apple review and staged-release approvals remain part of publishing.",
      },
      {
        step: "Support",
        title: "Monitor and plan the next iteration",
        description:
          "Agree on handoff, crash monitoring, analytics, and post-launch support in the project scope. Use real product feedback to prioritize future fixes and features.",
      },
    ],
  },
  {
    slug: "custom-software",
    title: "Custom Software Development",
    tagline: "Purpose-built software around the way your business actually runs.",
    description:
      "We design and build custom software systems tailored to your workflows, data, and team — not off-the-shelf tools forced to fit your business. From internal platforms and admin systems to client-facing products, each build is scoped, tested, and handed over as a maintainable system your team can own.",
    h1: "Custom Software Development for Real Workflows",
    icon: Code2,
    image: "/images/photo-1461749280684.webp",
    imageAlt: "Engineer building custom software across two monitors",
    fitFor: [
      "Your core operations live in tools that no longer fit the way you work.",
      "You need an internal system that connects data your teams touch every day.",
      "An off-the-shelf product falls short and you need something purpose-built.",
    ],
    features: [
      "Workflow-first scoping: we map how your team actually works before designing the system",
      "Data models built around your real entities, permissions, and audit needs",
      "Role-based access, workflow states, and integrations with the tools you already use",
      "Modular architecture so features can be added, changed, or removed without rework",
      "Automated tests and reviewed pull requests as a habit, not a one-time pass",
      "Documentation and a clean handoff your engineers can continue with confidence",
    ],
    stats: [
      { value: "Workflow", label: "scoping before a single screen" },
      { value: "Modular", label: "architecture built to change" },
      { value: "Documented", label: "handoff your team can own" },
    ],
    process: [
      {
        step: "Discover",
        title: "Map the real workflow",
        description:
          "We start with how your team actually does the work today: the data, the roles, the approvals, and where the current tools break. This becomes the scope, not an idealized version.",
      },
      {
        step: "Design",
        title: "Model data and permissions",
        description:
          "We define the entities, relationships, and access rules that the system must hold, then choose the stack that fits the data shape, the load, and the team that will maintain it.",
      },
      {
        step: "Build",
        title: "Deliver in reviewed increments",
        description:
          "Work ships in small, tested increments behind pull requests and automated checks. You see usable software early, and the design stays honest because each step is reviewed.",
      },
      {
        step: "Integrate",
        title: "Connect the tools you use",
        description:
          "We wire the system into the services your business already depends on, with clear boundaries, retry handling, and audit trails so integrations stay reliable.",
      },
      {
        step: "Hand over",
        title: "Document and transfer ownership",
        description:
          "The build is finished when your team can run and extend it. We hand over working documentation, environments, and monitoring — not a source dump.",
      },
    ],
  },
  {
    slug: "backend-development",
    title: "Backend Development",
    tagline: "Reliable APIs, data, and integrations that hold under load.",
    description:
      "We design and build the backend that powers your product: clean APIs, secure data models, and integrations that stay dependable as traffic and complexity grow. Whether it is a new service or a modernization of an existing system, the goal is a backend your team understands and trusts.",
    h1: "Backend & API Development You Can Trust",
    icon: Server,
    image: "/images/photo-1558494949.webp",
    imageAlt: "Developer working on backend services and APIs",
    fitFor: [
      "You need a new API layer to power a web, mobile, or third-party product.",
      "Your existing backend is hard to change, scale, or safely monitor.",
      "You must connect multiple systems, data sources, or services reliably.",
    ],
    features: [
      "Clean REST or GraphQL APIs with versioned, documented contracts",
      "Data modeling with proper constraints, indexing, and safe migrations",
      "Authentication, authorization, and least-privilege access by default",
      "Background jobs, queues, and event-driven work for anything slow",
      "Observability: structured logs, metrics, and tracing on the hot paths",
      "CI/CD with tested, repeatable deploys and clear rollback paths",
    ],
    stats: [
      { value: "Typed", label: "API contracts at every boundary" },
      { value: "Observable", label: "logs, metrics, and tracing" },
      { value: "CI/CD", label: "tested, repeatable deploys" },
    ],
    process: [
      {
        step: "Architect",
        title: "Define the service boundaries",
        description:
          "We map the data ownership, API contracts, and integration points before coding, so each service has one clear responsibility and a clean boundary.",
      },
      {
        step: "Data layer",
        title: "Model what the product must hold",
        description:
          "We design schemas, constraints, and indexes around the real queries, then plan safe migrations so schema changes never become a production incident.",
      },
      {
        step: "Implement",
        title: "Build typed, tested services",
        description:
          "Handlers stay thin, domain logic is explicit and tested, and the whole layer is typed so the next engineer inherits a codebase that explains itself.",
      },
      {
        step: "Harden",
        title: "Secure and make it observable",
        description:
          "We add authentication, rate limits, structured logging, and the metrics that will matter under load, before the first real users arrive.",
      },
      {
        step: "Ship & scale",
        title: "Deploy behind a pipeline",
        description:
          "Releases run through CI/CD with health checks and rollback. As traffic grows we add caching, queues, and horizontal scale where the load actually demands it.",
      },
    ],
  },
  {
    slug: "seo",
    title: "SEO & Growth",
    tagline: "Make your site easier to find, understand, and improve.",
    description:
      "Practical search work across crawlability, page quality, useful content, and measurement. We use Search Console and analytics to find issues and track changes; search visibility and business outcomes depend on many factors and are never guaranteed.",
    icon: Compass,
    image: "/images/photo-1460925895917.webp",
    imageAlt: "Analytics dashboard with growth charts on a laptop",
    fitFor: [
      "The right customers are not finding your business through search.",
      "You need a clear technical and content plan instead of a list of disconnected SEO tasks.",
      "You want reporting that connects search activity to meaningful inquiries and sales.",
    ],
    features: [
      "Crawl and indexation checks: robots directives, sitemaps, canonical URLs, redirects, status codes, and internal links",
      "Page-level improvements to titles, headings, descriptions, image text, structured data, and mobile experience where appropriate",
      "Search query and audience research turned into useful topic briefs, page plans, and content refresh priorities",
      "Local search support when relevant: accurate business details, location pages, and Google Business Profile upkeep",
      "Search Console and analytics setup or review, with a baseline for impressions, clicks, landing pages, and agreed inquiry actions",
      "Prioritized technical recommendations, implementation coordination, and follow-up checks after changes ship",
    ],
    stats: [
      { value: "Crawl & index", label: "help search engines access key pages" },
      {
        value: "Useful content",
        label: "answer the audience's real questions",
      },
      {
        value: "Measure & refine",
        label: "use Search Console and analytics data",
      },
    ],
    process: [
      {
        step: "Audit",
        title: "Check access, indexing, and page health",
        description:
          "Review crawl access, index coverage, redirects, canonicals, sitemap and robots settings, internal links, page templates, and available Search Console data. Findings are prioritized by impact and effort; timing depends on site size and access.",
      },
      {
        step: "Strategy",
        title: "Plan around people and search intent",
        description:
          "Research the language people use, the questions they need answered, and the pages already available. Build a focused content plan with a clear audience, purpose, source material, and internal-link path for each page.",
      },
      {
        step: "Execution",
        title: "Implement and publish carefully",
        description:
          "Coordinate agreed technical fixes and page updates with your development and content teams. Check titles, headings, links, mobile rendering, indexability, and structured data where it fits the page.",
      },
      {
        step: "Optimization",
        title: "Review evidence and choose next steps",
        description:
          "Use Search Console and analytics to review impressions, clicks, landing-page engagement, and tracked inquiries. Separate measured changes from assumptions, then revise priorities. Search engines control crawling, indexing, and ranking; no provider can promise a position.",
      },
    ],
  },
  {
    slug: "marketing",
    title: "Performance Marketing",
    tagline:
      "Coordinate paid campaigns, social content, and email around a clear goal.",
    description:
      "Campaign planning and execution across the channels included in your scope. We align the audience, offer, creative, landing page, budget, and measurement, then use observed results to guide the next test rather than promise a specific return.",
    icon: Radio,
    image: "/images/photo-1552664730.webp",
    imageAlt: "Marketing analytics workspace with campaign charts",
    fitFor: [
      "You are investing in ads but cannot clearly see what is driving qualified leads.",
      "Your campaigns need a stronger testing rhythm across creative, audiences, and offers.",
      "You want paid, social, and email activity to work toward the same business goal.",
    ],
    features: [
      "Channel and audience plan based on your offer, customers, budget, and existing data",
      "Paid search or social campaign setup, structure, creative briefs, and landing-page alignment",
      "Organic social content themes and publishing calendar when included in the agreed scope",
      "Email sequences and automation mapped to consent, audience stage, and a useful next action",
      "Conversion tracking plan for agreed website or app actions, with privacy and consent requirements considered",
      "Creative and message tests with a written hypothesis, observation period, and documented learning",
    ],
    stats: [
      { value: "Goal first", label: "define the action that matters" },
      {
        value: "Test with a reason",
        label: "change one meaningful variable at a time",
      },
      {
        value: "Read the data",
        label: "report results and limitations clearly",
      },
    ],
    process: [
      {
        step: "Audit",
        title: "Review the offer, accounts, and measurement",
        description:
          "Review current campaigns, audiences, landing pages, creative, budget, and available tracking. Agree which actions count as conversions and check that measurement is configured before using it to guide decisions.",
      },
      {
        step: "Strategy",
        title: "Choose channels and plan the journey",
        description:
          "Map how a person discovers the offer, evaluates it, and takes the next step. Set a test budget, audience assumptions, creative needs, and practical decision points that fit the available spend and data.",
      },
      {
        step: "Execution",
        title: "Launch, observe, and learn",
        description:
          "Publish approved campaign assets and test messages or formats against a stated hypothesis. Check delivery, landing-page behavior, and conversion events, allowing enough time and data before drawing conclusions.",
      },
      {
        step: "Optimization",
        title: "Refine based on evidence",
        description:
          "Review spend, reach, clicks, and the agreed conversion events alongside sales context. Platform attribution is not proof of incremental impact, so explain what is measured, what is modeled, and what remains uncertain before changing budgets.",
      },
    ],
  },
  {
    slug: "content",
    title: "Content & Copywriting",
    tagline:
      "Clear, useful writing shaped around your audience and brand voice.",
    description:
      "Website copy, campaign messages, and editorial content that explain your offer clearly and help readers decide what to do next. We build drafts from your expertise and source material, verify factual claims, and agree review and approval before publishing.",
    icon: Type,
    image: "/images/photo-1434030216411.webp",
    imageAlt: "Writer drafting copy in a notebook",
    fitFor: [
      "Your website does not explain your value clearly enough to the right buyers.",
      "You need a consistent editorial plan for search, education, and lead generation.",
      "Your email or landing-page copy needs to guide people toward a clear next step.",
    ],
    features: [
      "Website and landing-page messaging: audience, problem, offer, supporting evidence, and next step",
      "Editorial briefs and publishing plans based on customer questions, business priorities, and search intent",
      "Email, campaign, product, and social copy adapted to the channel and reader journey",
      "Voice and messaging guidance with examples your team can reuse",
      "Source and subject-matter review for factual claims, plus a clear client approval step",
      "Editing for structure, plain language, accessibility, metadata, and internal links where relevant",
    ],
    stats: [
      { value: "Understand", label: "audience, offer, and source material" },
      { value: "Write & review", label: "original drafts with fact checks" },
      { value: "Publish & learn", label: "measure and update useful content" },
    ],
    process: [
      {
        step: "Audit",
        title: "Understand the audience and current message",
        description:
          "Review the current pages, product information, customer questions, and any approved research. Identify unclear language, missing evidence, and places where readers may need a better explanation.",
      },
      {
        step: "Strategy",
        title: "Agree the message and content brief",
        description:
          "Set the page purpose, audience, key message, supporting proof supplied by your team, tone, call to action, sources, and review owners before writing begins.",
      },
      {
        step: "Execution",
        title: "Draft, fact-check, and edit",
        description:
          "Write original drafts for the agreed formats, check factual statements against supplied sources or subject experts, and edit for clarity, structure, brand voice, and accessibility. AI tools may assist research or drafting, but output is reviewed and verified before delivery.",
      },
      {
        step: "Optimization",
        title: "Publish and improve when evidence supports it",
        description:
          "After publication, review available reader feedback and analytics with you. Recommend revisions or experiments where there is enough traffic and a clear measurement plan; results vary and are not guaranteed.",
      },
    ],
  },
  {
    slug: "branding",
    title: "Branding & Design",
    tagline:
      "A coherent visual and verbal identity your team can use consistently.",
    description:
      "Brand discovery, positioning, messaging, and visual identity brought together in a usable system. The work is grounded in your business, audience, category, and goals rather than claims of guaranteed market perception.",
    icon: PenTool,
    image: "/images/photo-1561070791.webp",
    imageAlt: "Designer's desk with color swatches and brand sketches",
    fitFor: [
      "Your visual identity feels inconsistent across your website, product, and marketing.",
      "You are launching or repositioning and need a distinctive direction people can recognize.",
      "Your team needs reusable brand and interface rules to create work more consistently.",
    ],
    features: [
      "Discovery covering business goals, audience, existing materials, category context, and practical constraints",
      "Positioning and message foundations, including what makes the offer distinct and what evidence supports that difference",
      "Logo family, color palette, typography, imagery direction, and layout rules for real digital and print uses",
      "Accessible color and type decisions, responsive logo variants, and reusable digital components where in scope",
      "Brand voice principles and example language for website and marketing touchpoints",
      "Guidelines and organized source files so your team can apply the identity consistently",
    ],
    stats: [
      { value: "Discover", label: "business, audience, and context" },
      { value: "Define", label: "positioning, voice, and visual direction" },
      { value: "Apply", label: "usable assets and clear guidelines" },
    ],
    process: [
      {
        step: "Audit",
        title: "Understand the business and category",
        description:
          "Review your goals, audience, offer, existing identity, competitors, and category conventions. Use the findings to identify opportunities and constraints; competitor review informs the work but does not replace customer research.",
      },
      {
        step: "Strategy",
        title: "Agree a strategic and creative direction",
        description:
          "Define the position the business wants to own, the audience promise, voice principles, and a visual direction. Review the rationale and agree a route before developing the identity system.",
      },
      {
        step: "Execution",
        title: "Build the identity and its applications",
        description:
          "Develop logo variations, color, type, graphic elements, and examples across the agreed touchpoints. Check legibility, contrast, responsive use, and handoff needs as the system takes shape.",
      },
      {
        step: "Optimization",
        title: "Handoff a system the team can maintain",
        description:
          "Deliver approved assets, source files, and practical usage guidance. Further rollout, brand tracking, or ongoing design support can be scoped separately once the identity is in use.",
      },
    ],
  },
];

export type ProcessStep = { step: string; title: string; description: string };

export type ServicePreviewItem = {
  id: string;
  title: string;
  subtitle: string;
  domain: string;
  kind: "app" | "web" | "ai" | "seo" | "brand" | "marketing" | "content";
  entries: string[];
};

type PreviewSeed = [ServicePreviewItem["kind"], string, string, string[]];

const kindToDomain = (
  kind: ServicePreviewItem["kind"],
  index: number,
): string => {
  const domains: Record<string, string[]> = {
    app: ["pulsefit.app", "veloce.shop", "gather.events"],
    web: ["auraliving.com", "vitalis.health", "nexus.so"],
    ai: ["chatflow.ai"],
    seo: ["searchpulse.live"],
    branding: ["ember.brand", "nova.design", "fieldwork.studio"],
    marketing: [
      "freshperspective.social",
      "thewelcomeseries.com",
      "launchroom.io",
    ],
    content: [
      "thesundayedit.substack.com",
      "wordsthatwork.com",
      "notesfromstudio.substack.com",
    ],
  };
  const arr = domains[kind] || ["preview.local"];
  return arr[index % arr.length];
};

export interface ServicePreviewCopy {
  eyebrow: string;
  heading: string;
  accent: string;
  description: string;
  cardNote: string;
}

const servicePreviewCopy: Record<string, ServicePreviewCopy> = {
  "ai-development": {
    eyebrow: "Knowledge assistant",
    heading: "Answers grounded",
    accent: "in your sources",
    description:
      "A production RAG assistant we built: it retrieves relevant approved material, answers with source context, and routes uncertain requests for human review.",
    cardNote: "Delivered AI system",
  },
  seo: {
    eyebrow: "Search performance",
    heading: "Where growth",
    accent: "compounds",
    description:
      "The search dashboards we run for clients — technical health, live performance, and content planning in one place. Hover a card to pause it.",
    cardNote: "Live tracking view",
  },
  branding: {
    eyebrow: "Identity system",
    heading: "One brand,",
    accent: "every surface",
    description:
      "Identity systems we've shipped, showing how marks, color, typography, and applications work together across every surface. Hover a card to pause it.",
    cardNote: "Client identity systems",
  },
  marketing: {
    eyebrow: "Campaign lifecycle",
    heading: "From brief to",
    accent: "booked revenue",
    description:
      "The campaign, email, and planning systems we run for growing brands — brief through measurement, in one flow. Hover a card to pause it.",
    cardNote: "Managed campaigns",
  },
  content: {
    eyebrow: "Editorial system",
    heading: "Copy that earns",
    accent: "attention",
    description:
      "Journals, landing pages, and newsletters we've produced — clear, useful writing shaped around the reader. Hover a card to pause it.",
    cardNote: "Editorial work we ship",
  },
};

const defaultPreviewCopy: ServicePreviewCopy = {
  eyebrow: "Inside the work",
  heading: "What we build,",
  accent: "in action",
  description:
    "Screens from a delivered project — headers, panels and data — scrolling slowly. Hover a card to pause.",
  cardNote: "Delivered work",
};

export function getServicePreviewCopy(slug: string): ServicePreviewCopy {
  return servicePreviewCopy[slug] ?? defaultPreviewCopy;
}

const servicePreviewSeeds: Record<string, PreviewSeed[]> = {
  "ai-development": [
    [
      "ai",
      "Knowledge assistant",
      "RAG assistant we built",
      [
        "Ask about approved company information",
        "Retrieve relevant source passages",
        "Draft a grounded answer with citations",
        "Escalate uncertain requests for human review",
      ],
    ],
  ],
  "app-dev": [
    [
      "app",
      "PulseFit",
      "Fitness & Daily Workout App",
      [
        "Morning session · 7,400 steps",
        "Active streak · 14 days",
        "HIIT Cardio · 35 min completed",
        "Recovery & stretch routine",
        "Next workout scheduled for tomorrow",
      ],
    ],
    [
      "app",
      "Veloce",
      "E-commerce Shopping App",
      [
        "Spring/Summer Collection 2026",
        "Cart · 3 items ready for checkout",
        "Order status · Dispatched via express",
        "Saved wishlist · 12 items",
        "Exclusive member rewards active",
      ],
    ],
    [
      "app",
      "Gather",
      "Event Organization & Ticketing App",
      [
        "Upcoming event · Tech Summit 2026",
        "Registered attendees · 1,420 / 1,500",
        "Live schedule & speaker lineup",
        "QR check-in scanner ready",
        "Venue map & seating management",
      ],
    ],
  ],
  "web-dev": [
    [
      "web",
      "Aura Living",
      "E-commerce Retail Store",
      [
        "Everyday essentials. Crafted for longevity.",
        "Featured collection · Summer 2026",
        "Secure checkout with instant confirmation",
        "Over 4,500 verified customer reviews",
        "Free global shipping on orders over $100",
      ],
    ],
    [
      "web",
      "Vitalis Health",
      "Healthcare & Telehealth Platform",
      [
        "Modern healthcare around your schedule",
        "Book same-day virtual consultations",
        "Secure patient portal & health records",
        "Licensed specialists across 24 specialties",
        "Direct prescription delivery to your door",
      ],
    ],
  ],
  seo: [
    [
      "seo",
      "Search pulse",
      "Analytics dashboard",
      [
        "Organic search overview",
        "Search impressions · connect Search Console",
        "Clicks · review by query and page",
        "Queries in focus · based on your data",
        "Pages to refresh · prioritize after audit",
      ],
    ],
    [
      "seo",
      "Site health",
      "Technical audit",
      [
        "A clearer path to discovery",
        "Indexability · review key pages",
        "Canonical checks · validate setup",
        "Internal links · find orphaned pages",
        "Next review · agree project cadence",
      ],
    ],
    [
      "seo",
      "Topic atlas",
      "Content planning",
      [
        "Build around search intent",
        "Pillar · Sustainable living",
        "Cluster · Everyday essentials",
        "Intent · Compare options",
        "Next brief · Buying guide",
      ],
    ],
  ],
  branding: [
    [
      "brand",
      "Nova",
      "Visual identity",
      [
        "Stand apart. Stay yourself.",
        "Signature palette",
        "Typography · Expressive & clear",
        "Mark construction · Clear space",
        "Applications · Print & digital",
      ],
    ],
    [
      "brand",
      "Ember",
      "Brand guidelines",
      [
        "Warm by nature.",
        "Colour with character",
        "Voice · Thoughtful, never formal",
        "Photography · Honest moments",
        "Packaging · A lighter touch",
      ],
    ],
    [
      "brand",
      "Fieldwork",
      "Design system",
      [
        "Room to grow.",
        "A connected visual language",
        "Type scale · Display to detail",
        "Components · Consistent by design",
        "Launch kit · Ready to share",
      ],
    ],
  ],
  marketing: [
    [
      "marketing",
      "Fresh perspective",
      "Social campaign",
      [
        "Fresh angles for your audience.",
        "Campaign · Weekend reset",
        "Audience · Curious explorers",
        "Creative A · Discover more",
        "Creative B · Take the scenic route",
      ],
    ],
    [
      "marketing",
      "The welcome series",
      "Lifecycle email",
      [
        "Glad you found us.",
        "Day 01 · A warm welcome",
        "Day 03 · Meet your favourites",
        "Day 07 · A little inspiration",
        "Day 14 · Make it yours",
      ],
    ],
    [
      "marketing",
      "Launch room",
      "Campaign planner",
      [
        "One idea. Many ways to connect.",
        "Monday · Teaser",
        "Wednesday · Product story",
        "Friday · Community spotlight",
        "Sunday · Weekly recap",
      ],
    ],
  ],
  content: [
    [
      "content",
      "The Sunday edit",
      "Editorial journal",
      [
        "Good stories deserve a little space.",
        "A considered approach to everyday life",
        "Start with what matters",
        "Make room for curiosity",
        "A new perspective, every Sunday",
      ],
    ],
    [
      "content",
      "Words that work",
      "Landing page copy",
      [
        "A clearer message. A better first impression.",
        "The problem, simply put",
        "A solution worth knowing",
        "Proof that earns attention",
        "Your next step starts here",
      ],
    ],
    [
      "content",
      "Notes from the studio",
      "Newsletter",
      [
        "A small dose of inspiration.",
        "This week in the studio",
        "One idea to try today",
        "What we are reading",
        "Until next time, keep creating",
      ],
    ],
  ],
};

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((service) => service.slug === slug);
}

export function getServicePreviewItems(slug: string): ServicePreviewItem[] {
  if (!getServicePage(slug)) return [];
  return (servicePreviewSeeds[slug] ?? []).map(
    ([kind, title, subtitle, entries], index) => ({
      id: `${slug}-${index}`,
      kind,
      title,
      subtitle,
      domain: kindToDomain(kind, index),
      entries,
    }),
  );
}

export type CaseMetric = {
  label: string;
  value: string;
};

export type CaseStudy = {
  client: string;
  industry: string;
  period: string;
  title: string;
  slug: string;
  summary: string;
  services: string[];
  metrics: CaseMetric[];
  features?: string[];
  techBadges?: string[];
  categoryBadge?: string;
  techStack?: string[];
  thumbnail?: string;
  gallery?: string[];
  liveUrl?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    client: "Enterprise Client",
    industry: "AI Engineering · RAG Assistant",
    period: "2025",
    title: "AI-Powered Knowledge Assistant with RAG",
    slug: "ai-powered-knowledge-assistant-with-rag",
    summary:
      "Built a production-grade AI assistant that answers questions from the company's private knowledge base using Retrieval-Augmented Generation. Implemented end-to-end: data ingestion pipeline, vector search, and conversational interface with source citations.",
    services: [
      "RAG Architecture",
      "LangChain & LangGraph",
      "Azure AI Foundry",
      "Vector Database",
      "Conversational UI",
    ],
    metrics: [
      { label: "Response accuracy", value: "94%+" },
      { label: "Latency (p95)", value: "< 2.1s" },
      { label: "Documents indexed", value: "10,000+" },
    ],
    features: [
      "Multi-format document ingestion (PDF, DOCX, MD, HTML)",
      "Hybrid search: semantic + keyword with reranking",
      "Conversation memory with session context",
      "Source citations with document preview",
      "Role-based access control for sensitive data",
      "Azure OpenAI / GPT-4o integration",
    ],
    techStack: [
      "LangChain",
      "LangGraph",
      "Azure AI Foundry",
      "Azure OpenAI",
      "PostgreSQL + pgvector",
      "Next.js",
      "TypeScript",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80",
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80",
    ],
  },
  {
    client: "Yugibaba Health",
    industry: "E-commerce · Health & Fitness",
    period: "2025",
    title: "E-commerce Storefront for Health & Gym Products",
    slug: "e-commerce-storefront-for-health-gym-products",
    summary:
      "Designed and developed a complete e-commerce platform for selling health supplements (whey protein, mass gainers, pre-workouts) with integrated health guidance content. Built for performance, conversion, and seamless checkout experience.",
    services: [
      "E-commerce Development",
      "Product Catalog & Filtering",
      "Payment Integration",
      "Content Management",
      "Responsive UI/UX",
    ],
    metrics: [
      { label: "Conversion rate", value: "3.2%" },
      { label: "Page load (LCP)", value: "< 1.8s" },
      { label: "Products cataloged", value: "200+" },
    ],
    features: [
      "Category-based product discovery (protein, gainers, pre-workout, vitamins)",
      "Smart filtering: goals, dietary preferences, price range",
      "Health guidance blog integrated with product recommendations",
      "Guest checkout + account dashboard with order history",
      "Razorpay / Stripe payment integration",
      "Inventory management with low-stock alerts",
      "SEO-optimized product pages with schema markup",
    ],
    techStack: [
      "Next.js",
      "React",
      "PostgreSQL",
      "Prisma ORM",
      "Stripe / Razorpay",
      "Tailwind CSS",
      "Vercel",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    ],
    liveUrl: "https://yugibaba.com",
  },
  {
    client: "GoodMove",
    industry: "Mobile App · Events & Wellness",
    period: "2024",
    title: "Events & Wellness Platform with Health Integrations",
    slug: "events-wellness-platform-with-health-integrations",
    summary:
      "Built a comprehensive event management and wellness tracking app for GoodMove. Features live/upcoming/past event listings, activity logging (swimming, cycling, volleyball), Apple Health & Fitbit connectivity, and invitation-only access with OTP authentication.",
    services: [
      "Mobile App Development",
      "HealthKit & Fitbit Integration",
      "Real-time Notifications",
      "Invitation-only Auth",
      "Event Management System",
    ],
    metrics: [
      { label: "Active users", value: "5,000+" },
      { label: "Events managed", value: "200+" },
      { label: "Health sync success", value: "98%" },
    ],
    features: [
      "Home: Live, Upcoming, Past event tabs with filters",
      "Activity tracking: Swimming, Cycling, Volleyball + custom activities",
      "Profile: Name, email, mobile, height, weight, fitness goals",
      "Notifications: Real-time event updates, reminders, announcements",
      "Apple HealthKit integration (steps, workouts, heart rate, sleep)",
      "Fitbit API integration (activity, sleep, heart rate)",
      "Invitation-only access: admin approval via dashboard",
      "OTP-based authentication (no public signup)",
      "Offline-first sync with background reconciliation",
    ],
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Apple HealthKit",
      "Fitbit Web API",
      "Firebase / Supabase",
      "Node.js Backend",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
    ],
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.goodmove&hl=en_IN",
  },
  {
    client: "Internal & Client Projects",
    industry: "Backend Engineering · Dashboards & APIs",
    period: "2024-2025",
    title: "Admin Dashboards & REST APIs for Web Products",
    summary:
      "Designed and built multiple production-grade admin dashboards and REST API backends using Node.js. Includes role-based access, real-time analytics, content management, and seamless frontend integration for e-commerce, SaaS, and internal tools.",
    services: [
      "Node.js Backend Development",
      "REST API Design",
      "Admin Dashboard UI",
      "Database Architecture",
      "Authentication & Authorization",
    ],
    metrics: [
      { label: "API endpoints", value: "150+" },
      { label: "Avg response time", value: "< 85ms" },
      { label: "Uptime SLA", value: "99.9%" },
    ],
    features: [
      "RESTful APIs with OpenAPI/Swagger documentation",
      "Role-based access control (Admin, Manager, Editor, Viewer)",
      "Real-time analytics dashboard with charts & exports",
      "Content management for products, blogs, pages",
      "User management with audit logs",
      "Webhook system for third-party integrations",
      "Rate limiting, caching, request validation",
      "PostgreSQL with Prisma ORM, Redis caching",
      "Dockerized deployment with CI/CD pipelines",
    ],
    techStack: [
      "Node.js",
      "Express / Fastify",
      "TypeScript",
      "PostgreSQL",
      "Prisma ORM",
      "Redis",
      "Docker",
      "GitHub Actions",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    ],
    liveUrl: "https://bsmresworkbook.com/",
    slug: "admin-dashboards-rest-apis-for-web-products",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  rating?: number;
  role?: string;
  company?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "I came to Fonder Digital with basically nothing, just a rough idea of what I wanted for my ecommerce store and a logo I was never satisfied with. They ended up doing the whole thing — the site, the logo refresh, copywriting, even the SEO setup. What I didn't expect was how much the copywriting made a difference. I thought that part was 'just writing words' but they really understood how to talk to my customers. The site launched on time and honestly looked way better than what I had been sketching out in my head. But the thing that sealed it for me was about 9 months in. I noticed my product pages weren't ranking the way they should have been and my first thought was, oh no, they're gone now. I reached out and they jumped on a call within a day and sorted it out at no extra charge. I've worked with agencies before that would have just said 'that's out of scope.' They didn't. The one year support promise was actually real.",
    name: "Nadia Boulos",
    rating: 5,
  },
  {
    quote:
      "Honestly I was nervous hiring a dev team from India for a US based product. Time zone differences, communication gaps, you know the usual worries. But Fonder Digital made it pretty easy. What I appreciated most was the client dashboard — we could just open it and see what was going on instead of me constantly pinging them on email asking for updates. Weekly meetings were consistent, they stuck to the timeline we agreed on, and the app they delivered was genuinely well built. No drama, no scope creep. Would work with them again.",
    name: "Mason Lockwood",
    rating: 5,
  },
  {
    quote:
      "I love this company. Their job in designing is perfection. They know what they're doing and get your job done with satisfaction.",
    name: "Kynsaai",
    rating: 5,
  },
  {
    quote:
      "I love this company. Their job in designing is perfection. They know what they're doing and get your job done with satisfaction.",
    name: "Kynsaai",
    rating: 5,
  },
  {
    quote:
      "Fonder's UI/UX team designed our app beautifully. The interface is so smooth and user-friendly that our customers have already started praising it. Their understanding of user experience is remarkable!",
    name: "Programmer Aadi",
    rating: 5,
  },
  {
    quote:
      "I approached Fonder for an e-commerce site for my small business. They guided me through the process and delivered a clean, functional platform. Their attention to detail was truly impressive!",
    name: "Shiv Yadav",
    rating: 5,
  },
  {
    quote:
      "I found Fonder online and approached them for social media content. Their team is creative and professional, and the posts they've been designing are getting excellent engagement. Really happy with the results!",
    name: "Saurabh Kandari",
    rating: 5,
  },
  {
    quote:
      "I was unsure about hiring an agency for our website redesign, but Fonder proved me wrong! They gave our site a modern and classy look while making it more user-friendly. Excellent service!",
    name: "Rishabh Yadav",
    rating: 5,
  },
];

export type TechnologyDeepDive = {
  name: string;
  icon: string;
  role: string;
  how: string;
  seenIn: string[];
  description: string;
};

export const technologyDeepDives: TechnologyDeepDive[] = [
  {
    name: "LangChain",
    icon: "langchain",
    role: "Framework for building context-aware language model applications",
    how: "Pipeline: document ingestion → chunking → embeddings → vector search → LLM generation",
    seenIn: ["AI Development", "RAG Assistants", "Enterprise Knowledge Bases"],
    description: "Framework for building context-aware language model applications.",
  },
  {
    name: "LangGraph",
    icon: "langgraph",
    role: "Stateful multi-actor orchestration",
    how: "Graph-based workflow: nodes as agents, edges as message passing, persistence for resuming",
    seenIn: ["AI Development", "Complex Workflows", "Agentic Systems"],
    description: "Library for building stateful, multi-actor applications with LLMs.",
  },
  {
    name: "Azure AI Foundry",
    icon: "azure",
    role: "Enterprise AI platform",
    how: "Model selection, prompt flow, and evaluation in a unified Azure portal",
    seenIn: ["AI Development", "Microsoft Ecosystem", "Large-scale AI"],
    description: "Microsoft platform for building AI solutions at enterprise scale.",
  },
  {
    name: "PostgreSQL + pgvector",
    icon: "postgresql",
    role: "Vector database for RAG",
    how: "Store embeddings in PostgreSQL, use pgvector for cosine similarity search",
    seenIn: ["AI Development", "Database", "RAG Systems"],
    description: "Relational database with vector similarity search for RAG.",
  },
];

export type ServiceFramework = {
  eyebrow: string;
  heading: string;
  headingAccent: string;
  lede: string;
  stack: string[];
  flow: { step: string; title: string; description: string; id: string; label: string; detail: string }[];
  lenses: {
    title: string;
    label: string;
    icon: string;
    description: string;
    items: string[];
  }[];
  notes: {
    title: string;
    text: string;
    image: string;
    tag: string;
  }[];
};

export const serviceFramework: ServiceFramework = {
  eyebrow: "Our Approach",
  heading: "How we build digital products",
  headingAccent: "End-to-end",
  lede:
    "From strategy and design to development and deployment, we follow a proven process that delivers measurable results for every client.",
  stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Prisma"],
  flow: [
    { step: "Discover", title: "Choose a real, bounded use case", description: "Map users, questions, source material, data permissions, failure risks, and the actions an assistant should never take.", id: "1", label: "Discover", detail: "Research and analysis" },
    { step: "Prepare knowledge", title: "Make approved content retrievable", description: "Parse the selected documents, split them into meaningful chunks, attach useful metadata, create embeddings, and store them in PostgreSQL with pgvector or another suitable retrieval system.", id: "2", label: "Prepare", detail: "Ingestion and embeddings" },
    { step: "Build the assistant", title: "Connect retrieval, generation, and controls", description: "Expose a project-scoped API with FastAPI. Compose retrieval and model calls with LangChain; use LangGraph when the workflow needs state, branching, retries, or a human approval step.", id: "3", label: "Build", detail: "Development and API" },
    { step: "Evaluate & release", title: "Test answers and failure paths before launch", description: "Review source relevance, answer quality, refusals, privacy boundaries, latency, and cost against agreed examples. Fix and retest issues, then release through the project's approved hosting and CI/CD process.", id: "4", label: "Evaluate", detail: "Testing and release" },
  ],
  lenses: [
    { title: "Strategy", label: "Strategic", icon: "compass", description: "Define vision and goals", items: ["Research", "Analysis", "Roadmap"] },
    { title: "Design", label: "Design", icon: "palette", description: "Create user-centered interfaces", items: ["Wireframes", "Prototyping", "Design System"] },
    { title: "Development", label: "Dev", icon: "code", description: "Build scalable architectures", items: ["Coding", "Testing", "CI/CD"] },
    { title: "Deployment", label: "Deploy", icon: "cloud", description: "Controlled production releases", items: ["Monitoring", "Rollback", "Launch"] },
  ],
  notes: [
    {
      title: "Discovery",
      text:
        "We start by understanding your business goals, audience, and constraints. Research and analysis inform the roadmap.",
      image: "/images/photo-1557804506.webp",
      tag: "Strategy",
    },
    {
      title: "Design",
      text:
        "We create wireframes, prototypes, and visual designs that put users first. Accessibility and brand consistency are built in.",
      image: "/images/photo-1561070791.webp",
      tag: "Design",
    },
    {
      title: "Development",
      text:
        "Clean, maintainable code with automated testing and CI/CD. We build scalable architectures that grow with your business.",
      image: "/images/photo-1461749280684.webp",
      tag: "Development",
    },
    {
      title: "Deployment",
      text:
        "Controlled production releases with monitoring and rollback plans. We ensure your launch is smooth and reliable.",
      image: "/images/photo-1460925895917.webp",
      tag: "Deployment",
    },
  ],
};

export function getServiceFramework(slug: string): ServiceFramework | undefined {
  return serviceFramework;
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export const heroServices: {
  label: string;
  href: string;
  icon: LucideIcon;
}[] = [
  { label: "AI Development", href: "/services/ai-development", icon: Flame },
  {
    label: "Web Development",
    href: "/services/web-dev",
    icon: LayoutTemplate,
  },
  {
    label: "App Development",
    href: "/services/app-dev",
    icon: MonitorSmartphone,
  },
  { label: "SEO", href: "/services/seo", icon: Compass },
  { label: "Social Marketing", href: "/services/marketing", icon: Radio },
  { label: "Branding", href: "/services/branding", icon: PenTool },
  { label: "Content Writing", href: "/services/content", icon: Type },
];

export const heroRailServices: {
  label: string;
  href: string;
  icon: LucideIcon;
}[] = [
  { label: "AI Development", href: "/services/ai-development", icon: Flame },
  {
    label: "Generative AI Development",
    href: "/services/ai-development",
    icon: Sparkles,
  },
  {
    label: "Agentic AI Development",
    href: "/services/ai-development",
    icon: Bot,
  },
  {
    label: "AI Automation and Integration",
    href: "/services/ai-development",
    icon: Zap,
  },
  {
    label: "Custom Software Development",
    href: "/services/web-dev",
    icon: Code,
  },
  { label: "SEO & Growth", href: "/services/seo", icon: Compass },
  {
    label: "Web Application Development",
    href: "/services/web-dev",
    icon: LayoutTemplate,
  },
  {
    label: "Mobile App Development",
    href: "/services/app-dev",
    icon: MonitorSmartphone,
  },
  {
    label: "Content and Copywriting",
    href: "/services/content",
    icon: FileText,
  },
  { label: "Social Media Marketing", href: "/services/marketing", icon: Radio },
  {
    label: "Performance Marketing",
    href: "/services/marketing",
    icon: TrendingUp,
  },
  {
    label: "UI/UX and Product Design",
    href: "/services/branding",
    icon: Palette,
  },
];

export const serviceMenu: {
  label: string;
  items: { label: string; href: string; icon: LucideIcon }[];
}[] = [
  {
    label: "AI & Automation",
    items: [
      { label: "AI Development", href: "/services/ai-development", icon: Flame },
      { label: "Generative AI", href: "/services/ai-development#generative-ai", icon: Sparkles },
      { label: "Agentic AI", href: "/services/ai-development#agentic-ai", icon: Bot },
      { label: "RAG Implementation", href: "/services/ai-development#rag", icon: Database },
      { label: "AI Automation", href: "/services/ai-development#ai-automation", icon: Zap },
    ],
  },
  {
    label: "Software & Platforms",
    items: [
      { label: "Web Development", href: "/services/web-dev", icon: LayoutTemplate },
      { label: "App Development", href: "/services/app-dev", icon: MonitorSmartphone },
      { label: "Custom Software", href: "/services/custom-software", icon: Code },
      { label: "Backend Development", href: "/services/backend-development", icon: Server },
    ],
  },
  {
    label: "Digital Growth & Marketing",
    items: [
      { label: "SEO & Growth", href: "/services/seo", icon: Compass },
      { label: "Social Media Marketing", href: "/services/marketing#social-media", icon: Radio },
      { label: "Performance Marketing", href: "/services/marketing", icon: TrendingUp },
      { label: "Content & Copywriting", href: "/services/content", icon: FileText },
    ],
  },
  {
    label: "Brand & Design",
    items: [
      { label: "Branding & Design", href: "/services/branding", icon: PenTool },
      { label: "UI/UX Design", href: "/services/branding", icon: Palette },
    ],
  },
];