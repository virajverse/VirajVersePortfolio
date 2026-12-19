export type ProjectHighlight = {
  heading: string;
  points: string[];
};

export type PortfolioProject = {
  id: string;
  title: string;
  category: string;
  description: string;
  live: string;
  github?: string | null;
  imageSrc?: string | null;
  screenshots?: string[];
  skills?: string[];
  highlights?: ProjectHighlight[];
  order?: number;
};

/**
 * Verified architecture facts directly from the 10-project codebase audit.
 * Shown when visitors toggle the "Specs" lens in Selected Work.
 */
export const VERIFIED_PROJECT_SPECS: Record<string, string[]> = {
  "taliyo-complete-ecosystem": ["6 production apps", "Cross-app SSO & MFA", "Upstash Redis bus"],
  "blogary-multi-tenant-cms": ["NestJS 11 + Prisma 6", "27 Jest specs (325 tests)", "AWS S3 / SES / CW"],
  "shortly-link-telemetry": ["NestJS 12 + Fastify 5", "PostgreSQL 16 + RLS", "41 unit + 25 E2E tests"],
  "spectra-browser-infinity-scraper": ["100 MCP browser tools", "34 async scraper tools", "MV3 WebSocket bridge"],
  "ezyadmission-edtech-platform": ["425 API endpoints", "80 Mongoose schemas", "Razorpay + Turnstile"],
  "leadhunt-ai-crm-agent": ["16 CRM + 17 MCP tools", "37 SQLAlchemy models", "SSE streaming copilot"],
  "taliyo-neural-3d-ui": ["Three.js + GLSL shaders", "MediaPipe hand tracking", "6 interactive states"],
  "popwave-ai-article-writer": ["Dual NVIDIA NIM pipeline", "FastAPI + Next.js 16", "4 pytest unit checks"],
  "taliyo-creative-intelligence": ["Turso / libSQL cache", "6-pool LLM router", "Telegram webhook bot"],
  "verse-steering-wheel-cv": ["OpenCV + MediaPipe", "Local Win32 input", "Zero cloud dependency"],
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
