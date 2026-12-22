# VirajVerse Portfolio

Production **Next.js 14 App Router** portfolio and engineering case-study platform for **Viraj Srivastav** — Full-Stack & AI Systems Engineer.

- **Live Site:** [virajverseportfolio.vercel.app](https://virajverseportfolio.vercel.app)
- **GitHub:** [github.com/virajverse](https://github.com/virajverse)
- **LinkedIn:** [linkedin.com/in/viraj-srivastav](https://linkedin.com/in/viraj-srivastav)
- **Email:** virajsrivastav016@gmail.com

---

## Current Profile (Synchronized with ATS CV)

- **Professional Employment**
  - **[Jupsoft Systems](https://jupsoft.com)** — Full Stack Developer · **Full-time** (`Sep 2026 – Present`)
  - **[Taliyo Technologies](https://taliyotechnologies.com)** — Lead Full-Stack Developer · **Part-time** (`May 2025 – Present`; *Full-time: May 2025 – Sep 2026*)
  - **V5 IT Solution** — Graphic Designer · UI Assets & UX (`2023 – 2024`)
- **Independent Freelance:** Full-Stack Developer · Client SaaS & Web Products (`2023 – May 2025`)
- **Self-Taught Engineering Track:** Full-Stack, MCP Agents & Computer Vision (`2022 – Present`)
- **Education:** B.Com (Honours), School of Open Learning, University of Delhi (`Pursuing · Expected 2028`) · Class XII – Commerce (`2023`)

---

## Flagship Case Studies (10+ Audited Systems)

Each case study includes a **problem statement**, **architecture diagram**, **categorized tech stack**, **individual contribution**, **engineering challenges & solutions**, and **codebase-verified results**.

| # | Project | Highlights | Code / Live |
|---|---|---|---|
| 1 | **Blogary** | Multi-tenant headless CMS, Next.js 16 + NestJS 11, Prisma, Redis, 52-tool FastMCP, 325 Jest tests | [GitHub](https://github.com/virajverse/jupsoft-centralized-blog-platform) · [Live](https://blogary.jupsoft.com) |
| 2 | **Shortly** | NestJS + Fastify, PostgreSQL 16 RLS, Redis Lua, BullMQ, TRAI DLT SMS routing, 66 tests | Private / NDA · [Live](https://go.jupsoft.com) |
| 3 | **SpectraBrowser MCP** | 100 registered Chrome MV3 / CDP / RapidOCR tools (`134` combined with Infinity-Scraper) | [GitHub](https://github.com/virajverse/spectra-browser-mcp) |
| 4 | **Infinity-Scraper MCP** | 34 async scraping, singleton BrowserPool (`~1.8s`), Office/PDF streaming & OSINT tools | [GitHub](https://github.com/virajverse/infinity-scraper) |
| 5 | **LeadHunt** | B2B AI CRM, FastAPI + React 19, 37 SQLAlchemy models, 16 CRM + 17 MCP SSE copilot tools | Private / NDA |
| 6 | **Taliyo Technologies** | 6-app SaaS ecosystem, cross-subdomain SSO, TOTP MFA (`aal2`), 3 Supabase DBs, 5-LLM failover | [GitHub](https://github.com/virajverse/Taliyo-Technologies-Admin-panel) · [Live](https://taliyotechnologies.com) |
| 7 | **EzyAdmission** | K-12 marketplace, 425 API endpoints, 80 Mongoose schemas, Razorpay, 39-route RBAC admin | Private / NDA · [Live](https://ezyadmission.com) |
| 8 | **PopWave** | Multi-process AI newsroom, dual NVIDIA NIM pipeline, SEO gates, human editorial approval | Private / NDA · [Live](https://popwave.in) |
| 9 | **DesignOS** | Telegram-first AI design assistant, 49 commands, 6-pool / 14 NIM models, FLUX.2 1024px | [GitHub](https://github.com/virajverse/GraphicDeisgnerHolidayAGent) |
| 10 | **Verse Steering Wheel CV** | Local OpenCV + MediaPipe webcam wheel controller with Win32 click-through HUD | [GitHub](https://github.com/virajverse/Ashphalt-legends-steering-wheel) |
| + | **Taliyo Neural 3D UI** | Three.js + GLSL 3D brain visualization (13 regions, 34 pathways, optional gestures) | [GitHub](https://github.com/virajverse/Universe-No-1-Brain-Ui) · [Live](https://versebrain.vercel.app) |

### Metric Clarification: SpectraBrowser 134 vs 46 Tools
- **Aug 2026 (`v1.0`):** `43` tools (initial extension bridge + OpenAPI)
- **Sep 2026 (`v1.2`):** `46` tools (RapidOCR + media optimizer — source of legacy "46 tools" references)
- **Oct 2026 (`v2.0`):** `99` tools (self-healing clicks, macros, test recorder, memory, layout geometry)
- **Dec 2026 (current):** `100` SpectraBrowser tools + `34` Infinity-Scraper tools = **`134` registered MCP tools total**

---

## Tech Stack (This Repository)

- **Core:** Next.js 14 (App Router, Route Groups `(portfolio)`, `(classic)`, `(admin)`), React 18, TypeScript
- **UI & Motion:** Tailwind CSS, GSAP (ScrollTrigger / Flip), Framer Motion, Three.js, Spline Runtime
- **Data & Resilience:** Single-source-of-truth verified case studies (`src/data/verified-projects.ts`) with optional Supabase (PostgreSQL) sync and graceful static fallback
- **Security & Contact:** Resend, Cloudflare Turnstile phone reveal & admin hardening, IP rate limits, CSRF origin checks
- **Resume Studio:** Framed preview + direct download for the synchronized 2-page ATS-friendly PDF (`/resume`)

---

## Local Development

```bash
git clone https://github.com/virajverse/VirajVersePortfolio.git
cd VirajVersePortfolio
npm install
npm run dev
```

Open `http://localhost:3000`. The site works locally **even without `.env`**, loading the full verified dataset from `src/data/verified-projects.ts`.

To enable live Admin CMS mutations, contact inbox persistence, and Turnstile phone reveal, configure:

```env
ADMIN_PASSWORD="your-secure-admin-password"
NEXT_PUBLIC_SUPABASE_URL="https://your-project-id.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
RESEND_API_KEY="re_yourkey"
```

---

## Verification

```bash
npx tsc --noEmit
npm run build
```

For the updated drop-in GitHub Profile README (`virajverse/VirajVerse`), see [`docs/GITHUB_PROFILE_README.md`](docs/GITHUB_PROFILE_README.md).
