export type ProjectHighlight = {
  heading: string;
  points: string[];
};

export type ArchitectureLayer = {
  label: string;
  items: string[];
  accent?: "indigo" | "emerald" | "amber" | "zinc";
};

export type ChallengeSolution = {
  challenge: string;
  solution: string;
};

export type MetricResult = {
  value: string;
  label: string;
  detail: string;
};

export type TechGroup = {
  group: string;
  items: string[];
};

export type PortfolioProject = {
  id: string;
  title: string;
  category: string;
  description: string;
  live: string;
  github?: string | null;
  isPublicRepo?: boolean;
  repoVisibility?: "public" | "private";
  imageSrc?: string | null;
  screenshots?: string[];
  skills?: string[];
  specs?: string[];
  highlights?: ProjectHighlight[];
  order?: number;
  // MNC-level Case Study Fields
  role?: string;
  timeline?: string;
  problemStatement?: string;
  architectureSummary?: string;
  architectureLayers?: ArchitectureLayer[];
  techStackGroups?: TechGroup[];
  individualContribution?: string[];
  challengesAndSolutions?: ChallengeSolution[];
  results?: MetricResult[];
  showSpectraMetricAudit?: boolean;
};

/**
 * Verified architecture facts directly from codebase audits.
 * Shown when visitors toggle the "Specs" lens in Selected Work.
 */
export const VERIFIED_PROJECT_SPECS: Record<string, string[]> = {
  "blogary-multi-tenant-cms": ["NestJS 11 + Prisma", "52 FastMCP tools", "27 Jest specs (325 tests)"],
  "shortly-link-telemetry": ["NestJS + Fastify", "PostgreSQL 16 + RLS", "41 unit + 25 E2E tests"],
  "spectra-browser-infinity-scraper": ["100 browser MCP tools", "134 dual-server total", "Chrome MV3 + ONNX OCR"],
  "infinity-scraper": ["34 async MCP tools", "BrowserPool ~1.8s", "OSINT + Office streaming"],
  "leadhunt-ai-crm-agent": ["16 CRM + 17 MCP tools", "37 SQLAlchemy tables", "SSE streaming copilot"],
  "taliyo-complete-ecosystem": ["6 production apps", "Cross-app SSO & MFA", "3 Supabase DBs"],
  "ezyadmission-edtech-platform": ["425 API endpoints", "80 Mongoose schemas", "Razorpay + 39 RBAC keys"],
  "popwave-ai-article-writer": ["Dual NVIDIA NIM pipeline", "FastAPI + Next.js 16", "Human editorial gates"],
  "taliyo-creative-intelligence": ["49 Telegram commands", "6-pool / 14 NIM models", "FLUX.2 1024px renders"],
  "verse-steering-wheel-cv": ["OpenCV + MediaPipe", "Win32 click-through HUD", "Zero cloud dependency"],
  "taliyo-neural-3d-ui": ["Three.js + GLSL shaders", "13 regions / 34 paths", "MediaPipe hand gestures"],
};

export function getProjectCover(project: PortfolioProject): string {
  if (project.imageSrc && !project.imageSrc.includes("default.png")) {
    return project.imageSrc;
  }
  if (Array.isArray(project.screenshots) && project.screenshots.length > 0) {
    return project.screenshots[0];
  }
  return "/assets/seo/og-image.png";
}
