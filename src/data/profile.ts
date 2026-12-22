export type ExperienceItem = {
  id: string;
  org: string;
  role: string;
  employmentType: "Full-time" | "Part-time" | "Freelance" | "Self-Taught";
  track: "employment" | "freelance" | "self-taught";
  dates: string;
  priorPhase?: string;
  location: string;
  tag: string;
  icon: "jupsoft" | "taliyo" | "v5" | "freelance" | "selftaught";
  summary: string;
  highlights: string[];
  link?: string;
};

export type EducationItem = {
  degree: string;
  institution: string;
  status: string;
  period: string;
  note?: string;
};

export type CertificationItem = {
  title: string;
  issuer: string;
  year: string;
};

export type FeaturedRepo = {
  name: string;
  fullSlug: string;
  url: string;
  category: string;
  stack: string;
  description: string;
  caseStudySlug?: string;
};

export const PROFILE_META = {
  name: "Viraj Srivastav",
  headline: "Full-Stack & AI Systems Engineer",
  currentPrimaryRole: "Full Stack Developer at Jupsoft Systems (Full-time)",
  currentSecondaryRole: "Lead Full-Stack Developer at Taliyo Technologies (Part-time)",
  location: "Delhi, India",
  timezone: "IST (UTC+5:30)",
  availability: "Open to Full-Stack & AI Systems Roles",
  yearsShipping: "3+ Years",
  email: "virajsrivastav016@gmail.com",
  linkedin: "https://linkedin.com/in/viraj-srivastav",
  github: "https://github.com/virajverse",
  portfolio: "https://virajverseportfolio.vercel.app",
};

/**
 * Single source of truth for Professional Employment (synced with ATS CV & GitHub README).
 */
export const PROFESSIONAL_EMPLOYMENT: ExperienceItem[] = [
  {
    id: "jupsoft-systems",
    org: "Jupsoft Systems",
    role: "Full Stack Developer",
    employmentType: "Full-time",
    track: "employment",
    dates: "Sep 2026 – Present",
    location: "Delhi, India",
    tag: "Current · Full-time",
    icon: "jupsoft",
    link: "https://jupsoft.com",
    summary:
      "Full-time engineering across multi-tenant production SaaS products: Blogary headless CMS, Shortly link telemetry, EzyAdmission EdTech marketplace, PopWave AI newsroom, and LeadHunt B2B AI CRM.",
    highlights: [
      "Blogary CMS: Next.js 16, NestJS 11, Prisma, PostgreSQL, Redis, WebP media pipeline, HMAC webhooks, and a 52-tool FastMCP server",
      "Shortly: NestJS + Fastify, PostgreSQL 16 RLS, Redis Lua caching, BullMQ, TRAI DLT SMS routing, QR studio, and API telemetry firewall",
      "EzyAdmission: 425 active API endpoints, 78 Mongoose schemas + 2 user discriminators, Delhi DoE points engine, Razorpay, and 39-route RBAC admin",
      "PopWave & LeadHunt: Multi-process AI newsroom pipeline and FastAPI + React 19 B2B CRM with 37 SQLAlchemy tables and 16-tool SSE copilot",
    ],
  },
  {
    id: "taliyo-technologies",
    org: "Taliyo Technologies",
    role: "Lead Full-Stack Developer",
    employmentType: "Part-time",
    track: "employment",
    dates: "May 2025 – Present",
    priorPhase: "Full-time: May 2025 – Sep 2026",
    location: "Delhi, India",
    tag: "Part-time · 6-App Suite",
    icon: "taliyo",
    link: "https://taliyotechnologies.com",
    summary:
      "Lead engineering across a six-application SaaS ecosystem covering the agency storefront, operations admin, digital store, store admin, centralized SSO, and accounts dashboard, backed by three isolated Supabase databases.",
    highlights: [
      "Transitioned to Part-time in Sep 2026 after joining Jupsoft Systems full-time (previously Full-time from May 2025 – Sep 2026)",
      "Implemented cross-subdomain Supabase Auth SSO, TOTP MFA (AAL2) guards, RBAC isolation, Upstash Redis caching, and Cloudflare Turnstile protection",
      "Built multi-provider LLM routing and failover pools across NVIDIA NIM, Groq, OpenAI, Gemini, and OpenRouter for internal copilots and automation",
    ],
  },
  {
    id: "v5-it-solution",
    org: "V5 IT Solution",
    role: "Graphic Designer · UI Assets & UX",
    employmentType: "Part-time",
    track: "employment",
    dates: "2023 – 2024",
    location: "Delhi, India",
    tag: "Prior Role · Design",
    icon: "v5",
    summary:
      "Created production graphic design, brand collaterals, and UI assets while supporting early UX wireframing and layout design for client digital products.",
    highlights: [
      "Delivered UI assets, marketing creatives, and visual systems using Figma, Photoshop, and Canva",
      "Collaborated with developers on responsive layout consistency and visual polish",
    ],
  },
];

/**
 * Separate track for independent Freelance client work.
 */
export const FREELANCE_EXPERIENCE: ExperienceItem[] = [
  {
    id: "freelance-fullstack",
    org: "Independent Freelance Practice",
    role: "Full-Stack Developer · Client SaaS & Web Products",
    employmentType: "Freelance",
    track: "freelance",
    dates: "2023 – May 2025",
    location: "Delhi, India · Remote",
    tag: "10+ Client Builds",
    icon: "freelance",
    summary:
      "Scoped, architected, and shipped 10+ MERN, Next.js, and WordPress products directly for startups and small businesses prior to transitioning into full-time team leadership.",
    highlights: [
      "Built real-time analytics dashboards with WebSocket updates, mobile-first UI layouts, and image/CDN optimization",
      "Designed PostgreSQL schemas with Row-Level Security (RLS), REST APIs, CRM/invoicing workflows, and CI/CD pipelines on Vercel and AWS",
    ],
  },
];

/**
 * Separate track for Self-Taught engineering journey (distinct from paid employment).
 */
export const SELF_TAUGHT_JOURNEY = {
  period: "2022 – Present",
  title: "Self-Taught Software & AI Systems Track",
  summary:
    "Project-driven, continuous learning focused on production full-stack engineering, distributed backend architecture, Model Context Protocol (MCP) agent tooling, computer vision, and speech pipelines.",
  areas: [
    "Full-Stack TypeScript, Next.js App Router, React, NestJS & FastAPI",
    "PostgreSQL RLS, Redis concurrency, Prisma & SQLAlchemy ORM design",
    "Agentic AI systems, FastMCP tool servers, RAG pipelines & multi-LLM failover",
    "Local computer vision (OpenCV, MediaPipe), ONNX/RapidOCR & Win32 automation",
  ],
};

/**
 * Formal Education — synchronized across website, ATS CV, and GitHub README.
 */
export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Com (Honours)",
    institution: "School of Open Learning, University of Delhi",
    status: "Pursuing",
    period: "Expected 2028",
    note: "Distance / Open Learning programme pursued alongside full-time software engineering.",
  },
  {
    degree: "Class XII – Commerce",
    institution: "Sarvodaya Bal Vidyalaya, Delhi",
    status: "Completed",
    period: "2023",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: "Full-Stack Web Development", issuer: "freeCodeCamp", year: "2024" },
  { title: "Cloud Essentials", issuer: "IBM Cognitive Class", year: "2024" },
  { title: "Jest & Cypress Testing", issuer: "Test Automation University", year: "2024" },
  { title: "MongoDB Basics", issuer: "MongoDB University", year: "2023" },
];

/**
 * Transparent evolution audit explaining the SpectraBrowser 134 vs 46 tools difference.
 */
export const SPECTRA_TOOL_AUDIT = {
  summary:
    "Earlier snapshots and blog posts referenced 46 tools (September 2026 standalone SpectraBrowser release). The current verified dual-server suite registers 134 MCP tools total: 100 in SpectraBrowser MCP + 34 in Infinity-Scraper MCP.",
  versions: [
    {
      date: "Aug 2026",
      component: "SpectraBrowser MCP (v1.0)",
      count: "43 tools",
      note: "Initial Chrome Extension MV3 bridge, DOM inspection, DevTools network mirroring, and Port 8002 OpenAPI bridge.",
    },
    {
      date: "Sep 2026",
      component: "SpectraBrowser MCP (v1.2)",
      count: "46 tools",
      note: "Added RapidOCR (ONNX), smart canvas media optimizer, and storage audit/purge. Source of legacy '46 tools' references.",
    },
    {
      date: "Oct 2026",
      component: "SpectraBrowser MCP (v2.0)",
      count: "99 tools",
      note: "Expanded with self-healing click recovery, macros & test recorder, session memory, layout geometry, multi-tab handles, and script library.",
    },
    {
      date: "Dec 2026",
      component: "SpectraBrowser MCP (Current)",
      count: "100 tools",
      note: "Added isolated browser URL extraction tool across 17 tool groups.",
    },
    {
      date: "Current",
      component: "Infinity-Scraper MCP (Current)",
      count: "34 tools",
      note: "Dedicated async scraping, anti-bot SPA rendering, Office/PDF streaming, sitemap crawling, and OSINT/GEOINT reconnaissance.",
    },
    {
      date: "Combined",
      component: "Dual-Server MCP Suite Total",
      count: "134 tools",
      note: "100 SpectraBrowser + 34 Infinity-Scraper. Replaces earlier rough '180+' and legacy '46' estimates across all docs.",
    },
  ],
};

/**
 * Best public GitHub repositories prominently linked for recruiters.
 */
export const FEATURED_REPOS: FeaturedRepo[] = [
  {
    name: "spectra-browser-mcp",
    fullSlug: "virajverse/spectra-browser-mcp",
    url: "https://github.com/virajverse/spectra-browser-mcp",
    category: "AI Agents & MCP",
    stack: "Python · FastMCP · Chrome MV3 · ONNX",
    description: "100-tool live authenticated Chrome automation, CDP telemetry, RapidOCR, and self-healing QA MCP server.",
    caseStudySlug: "spectra-browser-infinity-scraper",
  },
  {
    name: "infinity-scraper",
    fullSlug: "virajverse/infinity-scraper",
    url: "https://github.com/virajverse/infinity-scraper",
    category: "AI Agents & Data",
    stack: "Python · FastMCP · Playwright · Pydantic",
    description: "34-tool async web scraping, dynamic SPA rendering, PDF/DOCX/XLSX streaming, and OSINT/GEOINT MCP server.",
    caseStudySlug: "infinity-scraper",
  },
  {
    name: "jupsoft-centralized-blog-platform",
    fullSlug: "virajverse/jupsoft-centralized-blog-platform",
    url: "https://github.com/virajverse/jupsoft-centralized-blog-platform",
    category: "Multi-Tenant SaaS",
    stack: "Next.js 16 · NestJS 11 · Prisma · PostgreSQL",
    description: "Blogary multi-tenant headless CMS with RBAC editorial workflows, Redis caching, HMAC webhooks, and 52-tool MCP server.",
    caseStudySlug: "blogary-multi-tenant-cms",
  },
  {
    name: "Taliyo-Technologies-Admin-panel",
    fullSlug: "virajverse/Taliyo-Technologies-Admin-panel",
    url: "https://github.com/virajverse/Taliyo-Technologies-Admin-panel",
    category: "Enterprise SaaS",
    stack: "Next.js · Node.js · Supabase · Upstash Redis",
    description: "Agency operations platform powering the 6-app Taliyo SaaS ecosystem with RBAC, SSO, invoices, and LLM routing.",
    caseStudySlug: "taliyo-complete-ecosystem",
  },
  {
    name: "GraphicDeisgnerHolidayAGent",
    fullSlug: "virajverse/GraphicDeisgnerHolidayAGent",
    url: "https://github.com/virajverse/GraphicDeisgnerHolidayAGent",
    category: "AI Automation",
    stack: "TypeScript · Node.js · NVIDIA NIM · FLUX.2",
    description: "DesignOS Telegram-first AI design assistant with 49 commands, 6-pool LLM failover, and 1024×1024 asset generation.",
    caseStudySlug: "taliyo-creative-intelligence",
  },
  {
    name: "Ashphalt-legends-steering-wheel",
    fullSlug: "virajverse/Ashphalt-legends-steering-wheel",
    url: "https://github.com/virajverse/Ashphalt-legends-steering-wheel",
    category: "Computer Vision",
    stack: "Python · OpenCV · MediaPipe · Win32",
    description: "Zero-hardware local webcam virtual steering wheel mapping hand gestures to racing-game controls with click-through HUD.",
    caseStudySlug: "verse-steering-wheel-cv",
  },
  {
    name: "Universe-No-1-Brain-Ui",
    fullSlug: "virajverse/Universe-No-1-Brain-Ui",
    url: "https://github.com/virajverse/Universe-No-1-Brain-Ui",
    category: "3D WebGL",
    stack: "Three.js · GLSL · MediaPipe · JavaScript",
    description: "Interactive 3D cognitive visualization mapping 13 subsystems, 34 signal pathways, and optional hand-gesture navigation.",
    caseStudySlug: "taliyo-neural-3d-ui",
  },
  {
    name: "VirajVersePortfolio",
    fullSlug: "virajverse/VirajVersePortfolio",
    url: "https://github.com/virajverse/VirajVersePortfolio",
    category: "Portfolio & CMS",
    stack: "Next.js 14 · TypeScript · Tailwind · Three.js",
    description: "This editorial portfolio + classic 3D mode with Turnstile protection, Resume Studio, and MNC-level case studies.",
  },
];
