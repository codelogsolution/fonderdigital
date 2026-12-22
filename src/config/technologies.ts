import type { LucideIcon } from "lucide-react";
import { LayoutGrid, Server, Smartphone, Database, Cloud } from "lucide-react";

export type TechCategory =
  "Frontend" | "Backend" | "Mobile" | "Data & CMS" | "Cloud & DevOps";

export type TechGroup = {
  category: TechCategory;
  description: string;
  items: { name: string; page?: string }[];
};

/** The five technology families shown on /technology — chips link to detail pages where `page` is set. */
export const techGroups: TechGroup[] = [
  {
    category: "Frontend",
    description:
      "Interfaces and web platforms built for speed, clarity, and a smooth experience on every device.",
    items: [
      { name: "React", page: "react" },
      { name: "Next.js", page: "nextjs" },
      { name: "TypeScript", page: "typescript" },
      { name: "JavaScript", page: "javascript" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Tailwind CSS" },
      { name: "Redux" },
      { name: "Framer Motion" },
      // { name: "Angular", page: "angular" },
    ],
  },
  {
    category: "Backend",
    description:
      "The services, APIs, and integrations that keep products reliable as they grow in load.",
    items: [
      { name: "Node.js", page: "nodejs" },
      { name: "Nest.js", page: "nestjs" },
      { name: "Express" },
      { name: "GraphQL", page: "graphql" },
      { name: "PHP", page: "laravel" },
      { name: "Laravel", page: "laravel" },
      { name: "Django" },
      { name: "Redis", page: "redis" },
      { name: "Stripe" },
    ],
  },
  {
    category: "Mobile",
    description:
      "Cross-platform and native apps chosen for the product — shared code or platform-specific when it earns its place.",
    items: [
      { name: "React Native", page: "react-native" },
      { name: "Kotlin", page: "kotlin" },
      { name: "Java" },
      { name: "Jetpack Compose" },
      { name: "Swift / iOS", page: "swift" },
      { name: "Flutter", page: "flutter" },
      { name: "Expo", page: "expo" },
      { name: "Android Studio", page: "android" },
      { name: "Xcode" },
    ],
  },
  {
    category: "Data & CMS",
    description:
      "Databases, vector stores, and content platforms matched to the data, the scale, and how the product queries it.",
    items: [
      { name: "MongoDB", page: "mongodb" },
      { name: "MySQL" },
      { name: "PostgreSQL", page: "postgresql" },
      { name: "Elasticsearch" },
      { name: "Supabase" },
      { name: "Firebase" },
      { name: "SQLite" },
      { name: "Room DB" },
      { name: "WordPress" },
      { name: "WooCommerce" },
      { name: "Sanity CMS" },
    ],
  },
  {
    category: "Cloud & DevOps",
    description:
      "Deployment, environments, and pipelines that make releases repeatable and the systems observable.",
    items: [
      { name: "AWS", page: "aws" },
      { name: "Azure", page: "azure" },
      { name: "DigitalOcean" },
      { name: "Docker", page: "docker" },
      { name: "Kubernetes", page: "kubernetes" },
      { name: "Vercel", page: "vercel" },
      { name: "Forge" },
      { name: "GitHub Actions" },
      { name: "CloudFormation" },
      { name: "Terraform" },
    ],
  },
];

export const techCategoryIcons: Record<TechCategory, LucideIcon> = {
  Frontend: LayoutGrid,
  Backend: Server,
  Mobile: Smartphone,
  "Data & CMS": Database,
  "Cloud & DevOps": Cloud,
};

export type TechFlowStep = {
  step: string;
  label: string;
  detail: string;
};

export type TechDetail = {
  slug: string;
  name: string;
  icon: string;
  category: TechCategory;
  tagline: string;
  whatItIs: string;
  usedFor: string[];
  howWeUse: string;
  flow: TechFlowStep[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const techDetails: TechDetail[] = [
  {
    slug: "react",
    name: "React",
    icon: "react",
    category: "Frontend",
    tagline: "The component layer behind most of our web and mobile work.",
    whatItIs:
      "React is a JavaScript library for building user interfaces from small, reusable components. It drives our dashboards, storefronts, portals, and product screens — usually paired with TypeScript and a state layer that keeps data flowing from API to UI.",
    usedFor: [
      "Interactive dashboards and admin panels",
      "E-commerce storefronts and product pages",
      "Stateful product interfaces and complex forms",
      "Real-time and data-heavy screens",
      "Shared design systems across products",
    ],
    howWeUse:
      "In our delivered work React is the default interface layer: plain React for focused web apps, React + Next.js when the product needs SEO and rendering performance, and React Native when the same component thinking should reach mobile. We keep components small and prop-driven so screens stay testable and swappable.",
    flow: [
      {
        step: "01",
        label: "Decompose",
        detail:
          "Break the product UX into a component tree before writing code.",
      },
      {
        step: "02",
        label: "Build",
        detail:
          "Assemble reusable, typed components with clear props and state.",
      },
      {
        step: "03",
        label: "State",
        detail:
          "Wire data flows — fetch, cache, validate, sync — to the APIs that own them.",
      },
      {
        step: "04",
        label: "Polish",
        detail:
          "Tune motion, empty states, and performance until it feels effortless.",
      },
      {
        step: "05",
        label: "Maintain",
        detail:
          "Document patterns and keep the system extensible for the next feature.",
      },
    ],
    faqs: [
      {
        q: "Why React over another framework?",
        a: "It has the deepest ecosystem for the kinds of products we ship, and the team's experience with it compounds. When a project calls for Angular or Vue, we say so up front — the tool follows the workload, not the other way around.",
      },
      {
        q: "Does React work with non-JavaScript backends?",
        a: "Yes. React talks to any backend that exposes a reliable API — Node.js, PHP Laravel, Java, .NET, or GraphQL. The frontend stays the same either way.",
      },
    ],
    related: ["nextjs", "typescript", "react-native"],
  },
  {
    slug: "nextjs",
    name: "Next.js",
    icon: "next.js",
    category: "Frontend",
    tagline:
      "Full-stack React for products that need performance from day one.",
    whatItIs:
      "Next.js is a React framework that adds routing, server-side rendering, and API routes on top of the component model we already know. It is the default choice when a project needs to be fast, searchable, and maintainable without assembling that plumbing by hand.",
    usedFor: [
      "Marketing sites and documentation that must rank",
      "E-commerce storefronts with server-driven product pages",
      "Dashboards with API routes and middleware auth",
      "App-like web products with offline and cache control",
    ],
    howWeUse:
      "This site itself is built on Next.js — static-first pages for content, server components where data lives, and client components only where interactivity demands it. On client projects we use the same split: render on the server for speed and SEO, hydrate for interaction, and keep API boundaries explicit.",
    flow: [
      {
        step: "01",
        label: "Scaffold",
        detail: "Choose the app structure, environments, and data boundaries.",
      },
      {
        step: "02",
        label: "Data layer",
        detail:
          "Define fetch patterns, caching, and API routes per page group.",
      },
      {
        step: "03",
        label: "UI",
        detail:
          "Build component screens with TypeScript and a shared design layer.",
      },
      {
        step: "04",
        label: "Ship",
        detail:
          "Deploy to Vercel or a container pipeline with preview environments.",
      },
      {
        step: "05",
        label: "Observe",
        detail: "Watch Core Web Vitals and error rates, then tune hot paths.",
      },
    ],
    faqs: [
      {
        q: "When is plain React better?",
        a: "For a pure internal admin tool where SEO and first-load weight don't matter, a React SPA is simpler. We reach for Next.js when searchability, speed, or API integration is part of the outcome.",
      },
    ],
    related: ["react", "vercel", "typescript"],
  },
  {
    slug: "typescript",
    name: "TypeScript",
    icon: "typescript",
    category: "Frontend",
    tagline: "The type system that keeps our codebases honest as they grow.",
    whatItIs:
      "TypeScript adds static types to JavaScript and runs in every modern toolchain. In practice it means API contracts are checked before deploy, refactors are safe, and the next developer inherits a codebase that explains itself.",
    usedFor: [
      "Web and mobile application code",
      "API contracts shared between frontend and backend",
      "Shared packages and design-system libraries",
      "Large refactors and long-lived codebases",
    ],
    howWeUse:
      "Every new build starts strict-mode TypeScript. We model domain data as types at the edges — API responses, form data, feature flags — so invalid states are caught at compile time instead of at 2 a.m. in production. The language is a tool for the team after the first month, not a ritual.",
    flow: [
      {
        step: "01",
        label: "Adopt",
        detail: "Enable strict mode from day one; no legacy any-holes.",
      },
      {
        step: "02",
        label: "Model",
        detail: "Write types for domain objects and API boundaries.",
      },
      {
        step: "03",
        label: "Check",
        detail: "Run the type checker in CI so merges stay green.",
      },
      {
        step: "04",
        label: "Refactor",
        detail: "Use the compiler as a safety net during restructuring.",
      },
    ],
    faqs: [
      {
        q: "Does TypeScript slow down development?",
        a: "It slows down the first line and speeds up every one after. On multi-week projects the payoff is immediate — most of our bugs are caught before they ever run.",
      },
    ],
    related: ["react", "nodejs", "javascript"],
  },
  {
    slug: "javascript",
    name: "JavaScript",
    icon: "javascript",
    category: "Frontend",
    tagline:
      "The language of the web — the foundation underneath everything else.",
    whatItIs:
      "JavaScript runs in every browser and, through Node.js, on the server. It is the common ground of our whole stack: frontend, backend, tooling, and build pipelines are all one language, which keeps hiring, sharing code, and moving features between layers cheap.",
    usedFor: [
      "Browser interaction and UI logic",
      "Server-side APIs and services via Node.js",
      "Build tooling and automation scripts",
      "Edge functions and lightweight compute",
    ],
    howWeUse:
      "Modern, idiomatic JavaScript is our baseline — modules, async/await, and the standard library over unnecessary dependencies. For anything longer-lived we move it to TypeScript quickly, but quick scripts, integrations, and prototypes stay in plain JS where that is the honest tool.",
    flow: [
      {
        step: "01",
        label: "Scope",
        detail:
          "Pick the runtime — browser, Node, edge — and the module shape.",
      },
      {
        step: "02",
        label: "Build",
        detail: "Write small, testable units with explicit async boundaries.",
      },
      {
        step: "03",
        label: "Harden",
        detail: "Add types, linting, and CI checks as the code grows.",
      },
      {
        step: "04",
        label: "Ship",
        detail: "Bundle, minify, and verify performance budgets.",
      },
    ],
    faqs: [
      {
        q: "JavaScript or TypeScript — which do you start with?",
        a: "TypeScript for anything the team will maintain beyond a few weeks; plain JavaScript for throwaway scripts and one-off integrations. The rule is about lifetime, not ideology.",
      },
    ],
    related: ["typescript", "nodejs", "react"],
  },
  {
    slug: "nodejs",
    name: "Node.js",
    icon: "node.js",
    category: "Backend",
    tagline: "Our default runtime for APIs, services, and real-time systems.",
    whatItIs:
      "Node.js runs JavaScript on the server. Its event-driven, non-blocking model is a strong fit for I/O-heavy services — REST APIs, WebSocket channels, streaming pipelines — and for teams that share one language across the stack.",
    usedFor: [
      "REST and WebSocket APIs",
      "Real-time features: presence, live updates, collaboration",
      "Data pipelines and background jobs",
      "Server-rendered web applications",
    ],
    howWeUse:
      "For new backends we start with a structured Node.js service — Express or NestJS depending on how much structure the team needs — and keep the runtime boring and observable: structured logs, health endpoints, and a containerized deploy. When a service is CPU-bound we say so honestly and reach for something else.",
    flow: [
      {
        step: "01",
        label: "Architect",
        detail: "Define service boundaries, data ownership, and API contracts.",
      },
      {
        step: "02",
        label: "Implement",
        detail:
          "Build handlers, validation, and domain logic with clear layers.",
      },
      {
        step: "03",
        label: "Test",
        detail:
          "Unit and integration tests around the paths that pay for themselves.",
      },
      {
        step: "04",
        label: "Deploy",
        detail:
          "Containerize, wire observability, and ship behind a load balancer.",
      },
      {
        step: "05",
        label: "Scale",
        detail:
          "Add caching, queues, and horizontal scale where the load demands it.",
      },
    ],
    faqs: [
      {
        q: "Node.js or a compiled language for the backend?",
        a: "Node.js wins on team velocity and shared language with the frontend. For CPU-heavy workloads — media processing, scientific compute — we recommend pairing it with a Go or Rust service instead.",
      },
    ],
    related: ["nestjs", "express", "graphql"],
  },
  {
    slug: "nestjs",
    name: "Nest.js",
    icon: "nest.js",
    category: "Backend",
    tagline:
      "Opinionated Node.js structure for backends that outlive their first sprint.",
    whatItIs:
      "NestJS is a Node.js framework that organizes services with modules, controllers, and dependency injection. It gives a growing backend a skeleton it can stand on for years, which matters when more than two people will touch the code.",
    usedFor: [
      "Enterprise-grade microservices",
      "APIs with auth, guard, and interceptor pipelines",
      "Teams that want enforced structure over freedom",
      "Event-driven and WebSocket services",
    ],
    howWeUse:
      "When a client's backend will be maintained by their own team, NestJS is our first recommendation. The explicit module layout means a new engineer can find the code that owns a feature in minutes. We keep controllers thin, put domain logic in services, and let the framework's testing seams do their job.",
    flow: [
      {
        step: "01",
        label: "Model",
        detail: "Slice the domain into modules with clear ownership.",
      },
      {
        step: "02",
        label: "Scaffold",
        detail:
          "Generate controllers, services, and DTOs; wire dependency injection.",
      },
      {
        step: "03",
        label: "Secure",
        detail: "Add guards, roles, and request validation at the module edge.",
      },
      {
        step: "04",
        label: "Integrate",
        detail:
          "Connect databases, queues, and third-party APIs through clean interfaces.",
      },
      {
        step: "05",
        label: "Document",
        detail: "Publish the OpenAPI spec so consumers never guess.",
      },
    ],
    faqs: [
      {
        q: "NestJS or plain Express?",
        a: "Express when the service is small, personal, and fast-moving. NestJS when the team is bigger, the service is long-lived, or structure itself is a requirement.",
      },
    ],
    related: ["nodejs", "express", "typescript"],
  },
  {
    slug: "express",
    name: "Express",
    icon: "express",
    category: "Backend",
    tagline: "The minimal Node framework — maximum freedom, minimum ceremony.",
    whatItIs:
      "Express is a deliberately thin HTTP framework for Node.js: routing, middleware, and error handling. You build the shape of your API exactly the way you want it, which makes it ideal for focused services and prototypes that may grow up.",
    usedFor: [
      "Lightweight REST APIs",
      "Prototypes that need to ship in days",
      "Gateway and edge services",
      "Internal tools and integrations",
    ],
    howWeUse:
      "We use Express when the backend is genuinely simple — one domain, a handful of routes, clear ownership. The trick is discipline: structured middleware, one error boundary, and a typed layer on top, so a small service doesn't quietly turn into a pile of handlers.",
    flow: [
      {
        step: "01",
        label: "Outline",
        detail: "List routes, payloads, and error cases before coding.",
      },
      {
        step: "02",
        label: "Scaffold",
        detail: "Set up app structure, config, and request logging.",
      },
      {
        step: "03",
        label: "Implement",
        detail: "Add controllers, services, and validation in thin layers.",
      },
      {
        step: "04",
        label: "Ship",
        detail: "Containerize and deploy with health checks and metrics.",
      },
    ],
    faqs: [
      {
        q: "Is Express outgrown quickly?",
        a: "Not if the service stays focused. When route count and collaborators grow past a point, we migrate the domain into NestJS modules without changing the API surface.",
      },
    ],
    related: ["nodejs", "nestjs"],
  },
  {
    slug: "graphql",
    name: "GraphQL",
    icon: "graphql",
    category: "Backend",
    tagline: "A typed query language that ends over- and under-fetching.",
    whatItIs:
      "GraphQL lets clients ask for exactly the data they need from one typed endpoint. It shines when many frontends — web, mobile, a future API consumer — share the same backend with different data shapes.",
    usedFor: [
      "Multi-client products sharing one backend",
      "Mobile apps with bandwidth-sensitive screens",
      "Federated teams evolving APIs without version hell",
      "Dashboards with deep, nested data needs",
    ],
    howWeUse:
      "We adopt GraphQL when two or more clients genuinely need different views of the same data. The schema becomes the contract: resolvers stay small, permissions live in one place, and every consumer benefits from the same typed API. One client and a stable shape? A plain REST API is cheaper.",
    flow: [
      {
        step: "01",
        label: "Schema",
        detail: "Design the type system around the domain, not the screens.",
      },
      {
        step: "02",
        label: "Resolvers",
        detail: "Implement data access with clear ownership and caching rules.",
      },
      {
        step: "03",
        label: "Guard",
        detail: "Add authentication, authorization, and depth limits.",
      },
      {
        step: "04",
        label: "Document",
        detail: "Publish the schema so clients build against it directly.",
      },
      {
        step: "05",
        label: "Observe",
        detail: "Track query performance and n+1 hot spots as usage grows.",
      },
    ],
    faqs: [
      {
        q: "GraphQL or REST for our product?",
        a: "REST is the default. GraphQL earns its place when multiple clients need flexible data shapes from one backend — otherwise the extra complexity costs more than it saves.",
      },
    ],
    related: ["nodejs", "nestjs"],
  },
  {
    slug: "laravel",
    name: "PHP / Laravel",
    icon: "laravel",
    category: "Backend",
    tagline:
      "Mature PHP tooling for the backends many of our clients already trust.",
    whatItIs:
      "Laravel is the leading PHP framework, and PHP remains one of the most deployed server languages in the world. Between its ORM, queues, and ecosystem, a competent team ships a complete business backend with remarkably few moving parts.",
    usedFor: [
      "E-commerce and SaaS backends",
      "Legacy systems that must stay maintainable",
      "Admin panels and content management features",
      "WordPress-adjacent and CMS-grade work",
    ],
    howWeUse:
      "A lot of our clients arrive with Laravel codebases we did not write. We treat them as first-class: typed where it helps, tested where it matters, and modernized incrementally rather than rewritten for the sake of it. New Laravel builds follow the same discipline — feature-folder structure, strict validation, and queues for anything slow.",
    flow: [
      {
        step: "01",
        label: "Audit",
        detail:
          "Map the existing system: what to keep, what to retire, what to fix.",
      },
      {
        step: "02",
        label: "Structure",
        detail: "Organize by feature; keep controllers thin and models honest.",
      },
      {
        step: "03",
        label: "Automate",
        detail: "Move slow work into queues and scheduled jobs.",
      },
      {
        step: "04",
        label: "Harden",
        detail: "Add tests and CI so changes stop being scary.",
      },
    ],
    faqs: [
      {
        q: "Why maintain PHP when Node is new?",
        a: "Because your product is not choosing a language — it is running on the team and infrastructure you already have. A well-kept Laravel backend is cheaper than a shiny rewrite that nobody knows.",
      },
    ],
    related: ["nodejs", "redis"],
  },
  {
    slug: "react-native",
    name: "React Native",
    icon: "react-native",
    category: "Mobile",
    tagline: "One codebase, two app stores — without losing the native feel.",
    whatItIs:
      "React Native renders real platform UI components from React code, so a team writes the app once and ships to iOS and Android. Native modules cover the gaps where platform APIs matter.",
    usedFor: [
      "Product apps with web and mobile twins",
      "Internal tools that must exist on both platforms",
      "Consumer apps with heavy React team overlap",
    ],
    howWeUse:
      "When a client already has React on the web and wants mobile, React Native is the honest default — shared design system, shared business logic, one language. We use Expo for the delivery pipeline so store submission stays boring. When a screen needs real platform depth, we drop to native modules instead of fighting the framework.",
    flow: [
      {
        step: "01",
        label: "Plan",
        detail: "Split shared logic from platform code up front.",
      },
      {
        step: "02",
        label: "Build",
        detail:
          "Develop screens with shared components and native where needed.",
      },
      {
        step: "03",
        label: "Integrate",
        detail: "Push notifications, auth, payments, and device APIs.",
      },
      {
        step: "04",
        label: "Ship",
        detail: "Publish via Expo store submission with staged rollouts.",
      },
      {
        step: "05",
        label: "Monitor",
        detail: "Crash and performance tracking from day one.",
      },
    ],
    faqs: [
      {
        q: "React Native, Flutter, or native?",
        a: "React Native when the team knows React; Flutter for pixel-perfect custom UI on both platforms; native when a single platform dominates or hardware depth is core. We decide with the client, not by habit.",
      },
    ],
    related: ["react", "expo", "flutter"],
  },
  {
    slug: "flutter",
    name: "Flutter",
    icon: "flutter",
    category: "Mobile",
    tagline:
      "Pixel-consistent cross-platform apps from a single Dart codebase.",
    whatItIs:
      "Flutter is Google's UI framework: it draws every pixel itself, so the app looks identical on Android, iOS, and the web. The cost is a separate language (Dart); the payoff is design fidelity that native teams often struggle to match across platforms.",
    usedFor: [
      "Design-led products where consistency is the point",
      "Apps with custom animation and heavy interactivity",
      "Cross-platform teams without deep iOS/Android history",
    ],
    howWeUse:
      "We reach for Flutter when the visual identity of the product is non-negotiable across both stores and the design system is rich enough to justify it. State management is decided early — usually the simplest one that survives — and platform channels are reserved for genuinely native work.",
    flow: [
      {
        step: "01",
        label: "Design tokens",
        detail: "Translate the design system into theme and layout primitives.",
      },
      {
        step: "02",
        label: "Screens",
        detail: "Build feature screens against shared components.",
      },
      {
        step: "03",
        label: "Platform",
        detail: "Bridge payments, push, and sensors through platform channels.",
      },
      {
        step: "04",
        label: "Ship",
        detail:
          "Release to both stores with staged rollout and crash reporting.",
      },
    ],
    faqs: [
      {
        q: "Flutter or React Native?",
        a: "Flutter when visual consistency across platforms outweighs sharing code with the web team. React Native when a React team and a shared codebase with web are the bigger win.",
      },
    ],
    related: ["react-native", "kotlin", "swift"],
  },
  {
    slug: "kotlin",
    name: "Kotlin",
    icon: "kotlin",
    category: "Mobile",
    tagline:
      "The modern native language for Android — our first choice for single-platform apps.",
    whatItIs:
      "Kotlin is Google's recommended language for Android, with first-class tooling in Android Studio. It is concise, null-safe, and now the default for Jetpack Compose — the current way to build Android UI.",
    usedFor: [
      "Android-only products where native is the right call",
      "Apps that need deep Android platform features",
      "KMP projects sharing logic across platforms",
    ],
    howWeUse:
      "When a product is Android-first or Android-only, we build natively in Kotlin with Jetpack Compose: modern UI code, less boilerplate, and a smaller maintenance surface than XML layouts. The discipline is the same as any of our stacks — small composable units, explicit state, and automated tests around the tricky paths.",
    flow: [
      {
        step: "01",
        label: "Architect",
        detail: "Decide Compose vs. legacy screens, and the module boundaries.",
      },
      {
        step: "02",
        label: "Build",
        detail: "Develop feature modules with clean, testable state.",
      },
      {
        step: "03",
        label: "Integrate",
        detail: "Payments, auth, notifications, and device features.",
      },
      {
        step: "04",
        label: "Ship",
        detail: "Play Store rollout with staged release and crash monitoring.",
      },
    ],
    faqs: [
      {
        q: "Kotlin Multiplatform or React Native?",
        a: "KMP when one Android codebase must feed several targets with maximum performance. React Native when the web team's React expertise is the bigger asset.",
      },
    ],
    related: ["android", "flutter", "jetpack-compose"],
  },
  {
    slug: "swift",
    name: "Swift / iOS",
    icon: "swift",
    category: "Mobile",
    tagline: "Native iOS, built in Xcode with the platform's full depth.",
    whatItIs:
      "Swift is Apple's modern language for iOS, and Xcode is the only serious way to ship it. Native iOS gets you the deepest hardware access, the smoothest platform UI, and first-class support for health, wallet, and other Apple ecosystems.",
    usedFor: [
      "iOS-first consumer products",
      "Apps that lean on HealthKit, ARKit, or Apple pay",
      "Design-led products where iOS polish is the benchmark",
    ],
    howWeUse:
      "For iOS-only or iOS-first products we build natively: Swift for logic, SwiftUI where it keeps the codebase lean, and UIKit where we need finer control. Xcode previews plus a real-device test matrix keep the UI honest, and we ship through TestFlight so feedback lands before the App Store does.",
    flow: [
      {
        step: "01",
        label: "Design",
        detail: "Lock the iOS information architecture and HIG fit.",
      },
      {
        step: "02",
        label: "Build",
        detail: "Compose features with SwiftUI; drop to UIKit where needed.",
      },
      {
        step: "03",
        label: "Test",
        detail: "Unit tests plus a real-device pass on each OS major.",
      },
      {
        step: "04",
        label: "Ship",
        detail: "App Store submission with staged rollout.",
      },
    ],
    faqs: [
      {
        q: "SwiftUI or UIKit?",
        a: "We start every screen in SwiftUI and use UIKit for the cases where SwiftUI's control is too coarse. The rule: whichever keeps the code shorter and the interaction smoother.",
      },
    ],
    related: ["kotlin", "react-native", "flutter"],
  },
  {
    slug: "expo",
    name: "Expo",
    icon: "expo",
    category: "Mobile",
    tagline: "The React Native pipeline that makes store delivery boring.",
    whatItIs:
      "Expo wraps React Native with a complete development and shipping environment: one command builds, signs, and submits to both app stores. It is also where fast iterations meet native modules when a screen needs them.",
    usedFor: [
      "React Native development and delivery",
      "Fast OTA updates between store releases",
      "Native-module extensions for custom hardware features",
    ],
    howWeUse:
      "Our React Native projects run on Expo with configuration plugins for the native bits we need. That keeps local development fast and turns 'ship to both stores' into a CI step instead of a weekend. When a project needs full native control, we eject — but only when it earns it.",
    flow: [
      {
        step: "01",
        label: "Configure",
        detail: "Set up the app manifest, icons, and store metadata.",
      },
      {
        step: "02",
        label: "Develop",
        detail: "Hot-reload development with native plugins as required.",
      },
      {
        step: "03",
        label: "Automate",
        detail: "CI builds, signing, and staged submissions.",
      },
      {
        step: "04",
        label: "Update",
        detail: "Ship JS updates over the air between store releases.",
      },
    ],
    faqs: [
      {
        q: "Is Expo limiting compared to bare React Native?",
        a: "For most products, no — and the speed it buys is real. When a custom native requirement appears, we extend it or eject; the choice is made per project, not per religion.",
      },
    ],
    related: ["react-native", "flutter"],
  },
  {
    slug: "android",
    name: "Android Studio",
    icon: "android-studio",
    category: "Mobile",
    tagline: "The professional toolchain for serious Android work.",
    whatItIs:
      "Android Studio is Google's official IDE for Android: layout tooling, emulator matrix, performance profilers, and the release pipeline to the Play Store. It is where every native Android build we ship is assembled and measured.",
    usedFor: [
      "Native Android development in Kotlin",
      "Performance profiling and memory debugging",
      "Play Store release management",
    ],
    howWeUse:
      "Every Android project — native Kotlin or React Native with native modules — is developed and profiled in Android Studio. That is where we catch the jank, the memory leaks, and the API-level gaps that only show up on real device matrices before the Play Store sees the release.",
    flow: [
      {
        step: "01",
        label: "Profile",
        detail: "Baseline performance on the target device matrix.",
      },
      {
        step: "02",
        label: "Build",
        detail:
          "Develop features against real device feedback, not just emulators.",
      },
      {
        step: "03",
        label: "Verify",
        detail:
          "API-level, screen-size, and input-method compatibility passes.",
      },
      {
        step: "04",
        label: "Release",
        detail: "Play staged rollout with crash and ANR monitoring.",
      },
    ],
    faqs: [
      {
        q: "How many device levels do you test against?",
        a: "At minimum: the lowest supported API, a mid-range flag, and the current flagship. For consumer products we add the client's market-share top devices.",
      },
    ],
    related: ["kotlin", "swift"],
  },
  {
    slug: "mongodb",
    name: "MongoDB",
    icon: "mongodb",
    category: "Data & CMS",
    tagline: "Document storage for data that refuses to fit a fixed shape.",
    whatItIs:
      "MongoDB stores data as flexible JSON-style documents, so schemas can evolve with the product instead of migrating in lockstep. Paired with its aggregation pipeline, it powers content-heavy and fast-iterating products well.",
    usedFor: [
      "Content and catalog data with evolving shapes",
      "Rapidly iterating products where migrations are a tax",
      "High-write feeds and event logs",
    ],
    howWeUse:
      "We choose MongoDB when the data model is genuinely document-shaped — catalogs, content, user-generated structure — and the team iterates fast enough that rigid migrations would slow the product. The discipline: model aggregates up front, index the hot reads, and keep transactions where correctness demands them.",
    flow: [
      {
        step: "01",
        label: "Model",
        detail: "Design the document layout around the real read paths.",
      },
      {
        step: "02",
        label: "Index",
        detail: "Index for the queries that pay rent, not every field.",
      },
      {
        step: "03",
        label: "Evolve",
        detail: "Let schemas grow in a controlled, versioned way.",
      },
      {
        step: "04",
        label: "Observe",
        detail: "Watch slow queries and write amplification as data grows.",
      },
    ],
    faqs: [
      {
        q: "MongoDB or PostgreSQL?",
        a: "PostgreSQL is our default for anything relational, transactional, or long-lived. MongoDB when documents are the natural shape of the data. Many of our products run both, each where it is strong.",
      },
    ],
    related: ["postgresql", "redis"],
  },
  {
    slug: "postgresql",
    name: "PostgreSQL",
    icon: "postgresql",
    category: "Data & CMS",
    tagline:
      "The relational backbone of most of our backends — and of our AI work.",
    whatItIs:
      "PostgreSQL is a battle-tested open-source relational database with strong typing, transactions, and a plugin ecosystem. With pgvector it doubles as a vector store, which is why it anchors both our classic backends and our RAG/AI projects.",
    usedFor: [
      "Transactional business data: orders, accounts, billing",
      "Embedding storage and vector search via pgvector",
      "Reporting and analytical queries on transactional data",
    ],
    howWeUse:
      "Where data has integrity requirements, it lives in PostgreSQL. For AI projects the same database holds the documents, the embeddings, and the audit trail — one source of truth with pgvector doing similarity search instead of a separate vector DB. The result: simpler ops, no data drift, and one backup story.",
    flow: [
      {
        step: "01",
        label: "Schema",
        detail: "Model the domain with proper constraints and indexing.",
      },
      {
        step: "02",
        label: "Migrate",
        detail: "Versioned migrations so structure changes are reviewable.",
      },
      {
        step: "03",
        label: "Tune",
        detail: "Explain the hot queries; index and partition where needed.",
      },
      {
        step: "04",
        label: "Protect",
        detail: "Backups, replication, and failover for production data.",
      },
    ],
    faqs: [
      {
        q: "Does pgvector replace dedicated vector databases?",
        a: "For most product workloads — up to tens of millions of vectors — yes, and the operational simplicity is worth a lot. At larger scale we compare it against purpose-built vector stores honestly.",
      },
    ],
    related: ["mongodb", "redis"],
  },
  {
    slug: "redis",
    name: "Redis",
    icon: "redis",
    category: "Data & CMS",
    tagline: "In-memory speed for the features that cannot wait for the disk.",
    whatItIs:
      "Redis is an in-memory data structure store used as a cache, a session layer, and a lightweight queue. Sub-millisecond reads make it the tool of choice anywhere latency is the product feature.",
    usedFor: [
      "Caching hot queries and rendered pages",
      "Session and rate-limit state",
      "Real-time leaderboards, counters, and presence",
      "Job queues for background work",
    ],
    howWeUse:
      "We use Redis at the edge of slower systems: cache the reads that hurt, queue the writes that can wait, and keep session state where lookups must be instant. The rules are simple — everything in Redis is disposable or time-boxed, and it is never the only copy of truth.",
    flow: [
      {
        step: "01",
        label: "Classify",
        detail: "Pick cache / queue / state use and size it honestly.",
      },
      {
        step: "02",
        label: "Key design",
        detail: "Design key names, TTLs, and eviction for the data shape.",
      },
      {
        step: "03",
        label: "Wire",
        detail: "Add cache-aside reads and queue consumers behind the API.",
      },
      {
        step: "04",
        label: "Observe",
        detail:
          "Hit rates, memory pressure, and queue depth in the dashboards.",
      },
    ],
    faqs: [
      {
        q: "Cache or database?",
        a: "PostgreSQL owns the data; Redis owns the speed. If a value can be rebuilt from the database it belongs in cache — never the other way around.",
      },
    ],
    related: ["postgresql", "mongodb"],
  },
  {
    slug: "aws",
    name: "AWS",
    icon: "aws",
    category: "Cloud & DevOps",
    tagline: "The cloud of record for most of our production systems.",
    whatItIs:
      "Amazon Web Services is the largest cloud platform, with managed services for compute, storage, databases, and AI. Its breadth means the boring parts of infrastructure — scaling, identity, security — are solved before the product code even runs.",
    usedFor: [
      "Production hosting of web and API workloads",
      "AI services: OpenAI integration, vector search, document AI",
      "Static sites, CDNs, and global delivery",
      "Event-driven and serverless architectures",
    ],
    howWeUse:
      "For new builds we prefer the managed path: containers or serverless over raw servers, infrastructure as code over consoles, and one region we understand deeply before we think about the second. The goal is a cloud bill and an ops load the client can actually read, not a catalog of services for their own sake.",
    flow: [
      {
        step: "01",
        label: "Design",
        detail: "Pick the service set against load, compliance, and budget.",
      },
      {
        step: "02",
        label: "Define",
        detail:
          "Write the infrastructure as code — Terraform or CloudFormation.",
      },
      {
        step: "03",
        label: "Secure",
        detail:
          "Identity, least-privilege, and network segmentation before launch.",
      },
      {
        step: "04",
        label: "Operate",
        detail:
          "Observability, cost dashboards, and a documented incident path.",
      },
      {
        step: "05",
        label: "Review",
        detail: "Quarterly cost and architecture reviews as the product grows.",
      },
    ],
    faqs: [
      {
        q: "AWS or Azure?",
        a: "Azure when the client lives in the Microsoft ecosystem or needs its compliance story. Otherwise AWS is the default. Both clouds get the same architecture discipline; the tooling changes, the method does not.",
      },
    ],
    related: ["azure", "docker", "kubernetes"],
  },
  {
    slug: "azure",
    name: "Azure",
    icon: "azure",
    category: "Cloud & DevOps",
    tagline:
      "Enterprise cloud, strongest where Microsoft already owns the room.",
    whatItIs:
      "Microsoft Azure is the enterprise cloud with deep ties to the Microsoft stack — Identity, Microsoft 365, and the AI Foundry. For organizations already standardized on Microsoft, it is the path of least resistance to serious scale.",
    usedFor: [
      "Enterprise workloads inside Microsoft-anchored organizations",
      "AI services: Azure OpenAI, AI Foundry, document intelligence",
      "Compliance-heavy environments with Microsoft audit tooling",
      "Multi-cloud strategies that keep parity with on-prem systems",
    ],
    howWeUse:
      "Our RAG and AI projects often land on Azure when the client's data and identity already live in the Microsoft ecosystem. Azure AI Foundry gives us model selection, evaluation, and deployment in one managed surface, which is exactly the shape an AI feature should have: observable, replaceable, and cheap to run when idle.",
    flow: [
      {
        step: "01",
        label: "Assess",
        detail: "Map existing Microsoft assets — identity, data, AI.",
      },
      {
        step: "02",
        label: "Provision",
        detail: "Stand up resources with Bicep or Terraform, reviewed in PRs.",
      },
      {
        step: "03",
        label: "Integrate",
        detail: "Wire AI services with guardrails and cost caps.",
      },
      {
        step: "04",
        label: "Govern",
        detail: "Policy, logging, and cost attribution per team and service.",
      },
    ],
    faqs: [
      {
        q: "Can the same AI feature run on AWS and Azure?",
        a: "Yes — that is a deliberate property of how we build. The model layer is an abstraction; swapping clouds changes config and tooling, not architecture. We have shipped the same feature on both.",
      },
    ],
    related: ["aws", "docker", "kubernetes"],
  },
  {
    slug: "docker",
    name: "Docker",
    icon: "docker",
    category: "Cloud & DevOps",
    tagline: "The same build, the same behavior, from laptop to production.",
    whatItIs:
      "Docker packages an application and everything it needs into a container — one artifact that runs identically on a developer's machine, in CI, and in production. It is the foundation of our repeatable delivery.",
    usedFor: [
      "Consistent, reproducible application builds",
      "CI/CD pipelines with isolated environments",
      "Multi-service systems that must ship together",
    ],
    howWeUse:
      "Every service we ship is containerized. Multi-stage builds keep images small and the toolchain out of the runtime layer, and the image tag is the unit of deployment — what we tested is exactly what runs. That single habit removes a whole class of 'works on my machine' incidents.",
    flow: [
      {
        step: "01",
        label: "Distill",
        detail: "Define the minimal runtime the service actually needs.",
      },
      {
        step: "02",
        label: "Build",
        detail: "Multi-stage builds; no build tools in the final layer.",
      },
      {
        step: "03",
        label: "Test",
        detail: "Container-level tests: health checks, resource limits.",
      },
      {
        step: "04",
        label: "Deploy",
        detail: "Push to a registry; compose or orchestrate per environment.",
      },
    ],
    faqs: [
      {
        q: "Docker or raw VMs?",
        a: "Containers for anything we run more than one service of or iterate on. A handful of well-understood workloads can stay on VMs honestly; the moment orchestration is needed, Docker is the floor, not the ceiling.",
      },
    ],
    related: ["kubernetes", "aws", "vercel"],
  },
  {
    slug: "kubernetes",
    name: "Kubernetes",
    icon: "kubernetes",
    category: "Cloud & DevOps",
    tagline:
      "For the systems that must be up, scaled, and rolling forward — always.",
    whatItIs:
      "Kubernetes is the orchestration layer for containerized systems: it places, scales, heals, and rolls out deployments across a cluster. It is the right tool when a product is a fleet of services, not a single app.",
    usedFor: [
      "Multi-service production systems with strict uptime needs",
      "Workloads that must autoscale with demand",
      "Platform teams standardizing internal deployments",
    ],
    howWeUse:
      "We recommend Kubernetes when the system has reached that weight: many services, rolling releases, and real scale. Below that threshold we are honest that managed containers or a single orchestrator is cheaper to run. Where K8s is the answer, we use managed control planes and keep the operator surface boring.",
    flow: [
      {
        step: "01",
        label: "Cluster",
        detail: "Managed control plane, right-sized node pools.",
      },
      {
        step: "02",
        label: "Deploy",
        detail: "Helm charts and progressive delivery with canaries.",
      },
      {
        step: "03",
        label: "Observe",
        detail: "Metrics, logs, and tracing wired before the first release.",
      },
      {
        step: "04",
        label: "Operate",
        detail: "Automated scaling, upgrades, and rollback paths.",
      },
    ],
    faqs: [
      {
        q: "Is Kubernetes overkill for our product?",
        a: "Usually, at the start. We introduce it when service count and uptime requirements actually justify the operational cost — and we say so plainly during the architecture review.",
      },
    ],
    related: ["docker", "aws", "azure"],
  },
  {
    slug: "vercel",
    name: "Vercel",
    icon: "vercel",
    category: "Cloud & DevOps",
    tagline: "The fastest path from Next.js commit to global production.",
    whatItIs:
      "Vercel is the deployment platform built around the Next.js stack: preview deploys per branch, edge network delivery, and zero-config infrastructure. For marketing sites and Next.js products it removes the entire DevOps layer.",
    usedFor: [
      "Next.js marketing sites and product apps",
      "Preview environments for every pull request",
      "Edge-rendered, globally distributed web apps",
    ],
    howWeUse:
      "Client-facing Next.js projects — including this site — deploy on Vercel. Each branch gets a preview URL in the PR, which changes how reviews happen: people argue with a running build instead of a diff. Where the client's workloads require their own cloud, we keep the app portable and host it elsewhere.",
    flow: [
      {
        step: "01",
        label: "Connect",
        detail: "Link the repository; map environments to branches.",
      },
      {
        step: "02",
        label: "Preview",
        detail: "Every PR renders a live preview URL.",
      },
      {
        step: "03",
        label: "Ship",
        detail: "Production deploy with instant global rollback.",
      },
      {
        step: "04",
        label: "Watch",
        detail: "Analytics and performance budgets in the same console.",
      },
    ],
    faqs: [
      {
        q: "Can we self-host the same app?",
        a: "Yes — the application itself is standard Next.js. Vercel is a deployment choice, not an architectural lock-in, and we keep that door open by default.",
      },
    ],
    related: ["nextjs", "aws", "docker"],
  },
];

export function getTechDetail(slug: string): TechDetail | undefined {
  return techDetails.find((t) => t.slug === slug);
}

/** Slugs that have a detail page, for link generation and nav. */
export const techDetailSlugs = techDetails.map((t) => t.slug);
