import type { PortfolioProject } from "@/components/v2/types";

/**
 * Single-source-of-truth MNC-level case studies for all 10 flagship requested projects
 * (plus Taliyo Neural 3D UI retained so existing /projects/taliyo-neural-3d-ui links stay valid).
 *
 * Every metric is sourced directly from repository/codebase audits — no fabricated vanity numbers.
 */
export const VERIFIED_PROJECTS: PortfolioProject[] = [
  {
    id: "blogary-multi-tenant-cms",
    order: 1,
    title: "Blogary — Multi-Tenant Headless CMS & MCP Suite",
    category: "Multi-Tenant SaaS",
    role: "Full Stack Developer · Jupsoft Systems",
    timeline: "Sep 2026 – Present",
    description:
      "Centralized multi-site headless blog CMS managing multiple tenant websites from one Next.js 16 + NestJS 11 backend with PostgreSQL/Prisma, Redis caching, WebP media pipelines, HMAC webhooks, and a 52-tool FastMCP super-admin server.",
    live: "https://blogary.jupsoft.com",
    github: null,
    repoVisibility: "private",
    imageSrc: "/assets/projects-screenshots/flagship/blogary-multi-tenant-cms/cover.webp",
    screenshots: [
      "/assets/projects-screenshots/flagship/blogary-multi-tenant-cms/cover.webp",
      "/assets/projects-screenshots/flagship/blogary-multi-tenant-cms/shot-1.webp",
      "/assets/projects-screenshots/flagship/blogary-multi-tenant-cms/shot-2.webp",
      "/assets/projects-screenshots/flagship/blogary-multi-tenant-cms/shot-3.webp",
      "/assets/projects-screenshots/flagship/blogary-multi-tenant-cms/shot-4.webp",
      "/assets/projects-screenshots/flagship/blogary-multi-tenant-cms/shot-5.webp",
      "/assets/projects-screenshots/flagship/blogary-multi-tenant-cms/shot-6.webp",
    ],
    skills: ["next", "nestjs", "ts", "prisma", "postgres", "redis", "awsS3", "mcp", "jest", "docker"],
    problemStatement:
      "Multiple Jupsoft web properties (including Jupsoft Cloud and DigifyNext) needed independent blogs, SEO audits, redirects, and editorial approvals — without deploying and maintaining a separate CMS database, admin panel, and image pipeline per domain.",
    architectureSummary:
      "A single modular NestJS 11 REST backend serves dynamic database-driven tenants stored in PostgreSQL via Prisma. Redis caches hot read paths, presigned S3 WebP uploads avoid buffering large binaries through Node, HMAC-SHA256 webhooks trigger instant ISR cache revalidation on tenant frontends, and a 52-tool FastMCP server lets AI agents operate as audited super-admins.",
    architectureLayers: [
      { label: "Clients & AI", items: ["Next.js 16 Admin Studio", "Tenant Frontends (ISR)", "52-Tool FastMCP Agent"], accent: "indigo" },
      { label: "API & Auth", items: ["NestJS 11 REST API", "JWT Access + Refresh", "5-Stage RBAC Editorial Workflow"], accent: "emerald" },
      { label: "Data & Media", items: ["PostgreSQL (Prisma 6)", "Redis Cache Layer", "AWS S3 Presigned WebP"], accent: "amber" },
      { label: "Delivery & Ops", items: ["HMAC-SHA256 Webhooks", "Retry Logs & Audit Trail", "SEO Audit & 301 Redirects"], accent: "zinc" },
    ],
    techStackGroups: [
      { group: "Frontend", items: ["Next.js 16", "React", "TypeScript", "Tailwind CSS", "TipTap Rich Editor"] },
      { group: "Backend & MCP", items: ["NestJS 11", "FastMCP (52 tools)", "REST + OpenAPI", "HMAC-SHA256 Webhooks"] },
      { group: "Data & Infra", items: ["PostgreSQL (Supabase Pooler)", "Prisma 6", "Redis", "AWS S3 / CloudWatch", "Docker"] },
      { group: "Testing", items: ["Jest (27 spec files / 325 tests)"] },
    ],
    individualContribution: [
      "Architected dynamic database-driven multi-tenancy so new websites onboard immediately with zero hardcoded website IDs or redeployments.",
      "Implemented the 5-stage editorial lifecycle (draft → review → approve → schedule/publish → archive) with RBAC permissions, audit logs, and translation upserts.",
      "Built presigned S3 media confirmation workflows, automated SEO audit scoring, 301 redirect rules, and cache-revalidation webhook dispatch with retry queues.",
      "Designed and documented the 52-tool FastMCP admin server enabling automated content extraction, sanitization, publishing, and pre-flight health checks.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Hardcoded tenant slugs break whenever marketing launches a new domain or subdomain.",
        solution: "Moved tenant registry, API keys, and revalidation URLs entirely into PostgreSQL with dynamic runtime resolution and strict hostname normalization.",
      },
      {
        challenge: "Publishing changes left stale pages cached across external Next.js tenant websites.",
        solution: "Added HMAC-SHA256 signed POST webhooks targeting each tenant's `/api/revalidate` endpoint, backed by persistent webhook delivery logs and manual/auto retry.",
      },
      {
        challenge: "Pasting raw Word/web articles injected unsafe HTML and broke responsive layouts.",
        solution: "Enforced server-side HTML sanitization, slug parity validation, and presigned WebP image conversion before publishing.",
      },
    ],
    results: [
      { value: "52 Tools", label: "FastMCP Admin Server", detail: "Full CRUD, SEO audit, redirects, analytics & webhooks exposed to AI agents." },
      { value: "325 Tests", label: "Automated Coverage", detail: "27 Jest specification files validating RBAC, workflows, and API contracts." },
      { value: "Dynamic", label: "Tenant Onboarding", detail: "Zero hardcoded site IDs; new tenant domains activate via DB/API without code changes." },
    ],
  },
  {
    id: "shortly-link-telemetry",
    order: 2,
    title: "Shortly — Multi-Tenant Link Telemetry & SMS Routing",
    category: "Backend & Telemetry",
    role: "Full Stack Developer · Jupsoft Systems",
    timeline: "Sep 2026 – Present",
    description:
      "High-throughput URL shortening, branded-domain redirect, QR studio, and bulk CSV/SMS telemetry platform built with NestJS, Fastify, PostgreSQL 16 Row-Level Security (RLS), Redis Lua scripts, BullMQ, and TRAI DLT Sender-ID routing.",
    live: "https://go.jupsoft.com",
    github: null,
    repoVisibility: "private",
    imageSrc: "/assets/projects-screenshots/flagship/shortly-link-telemetry/cover.webp",
    screenshots: [
      "/assets/projects-screenshots/flagship/shortly-link-telemetry/cover.webp",
      "/assets/projects-screenshots/flagship/shortly-link-telemetry/shot-1.webp",
      "/assets/projects-screenshots/flagship/shortly-link-telemetry/shot-2.webp",
      "/assets/projects-screenshots/flagship/shortly-link-telemetry/shot-3.webp",
      "/assets/projects-screenshots/flagship/shortly-link-telemetry/shot-4.webp",
      "/assets/projects-screenshots/flagship/shortly-link-telemetry/shot-5.webp",
      "/assets/projects-screenshots/flagship/shortly-link-telemetry/shot-6.webp",
      "/assets/projects-screenshots/flagship/shortly-link-telemetry/shot-7.webp",
      "/assets/projects-screenshots/flagship/shortly-link-telemetry/shot-8.webp",
    ],
    skills: ["nestjs", "fastify", "ts", "postgres", "redis", "docker", "jest", "next"],
    problemStatement:
      "Enterprise SMS campaigns in India require compact links, TRAI DLT-compliant Sender-ID routing, tenant isolation, and real-time click attribution — without redirect latency degrading campaign delivery or exposing one tenant's analytics to another.",
    architectureSummary:
      "Built on NestJS with the Fastify HTTP adapter for low-overhead redirects. Hot short-code lookups hit Redis first, PostgreSQL 16 enforces tenant isolation at the database layer via Row-Level Security (RLS), and BullMQ offloads bulk CSV ingestion, QR generation, and analytics rollups to background workers.",
    architectureLayers: [
      { label: "Ingress & Edge", items: ["Branded Domain Router", "API Telemetry Firewall", "Per-Key Rate Limiting"], accent: "indigo" },
      { label: "Core Engine", items: ["NestJS + Fastify Adapter", "TRAI DLT Sender-ID Router", "QR Code Studio"], accent: "emerald" },
      { label: "Fast Path & DB", items: ["Redis + Lua Atomic Scripts", "PostgreSQL 16 + Strict RLS", "BullMQ Job Queues"], accent: "amber" },
      { label: "Verification", items: ["41 Unit Tests", "25 E2E Integration Tests", "Tenant Isolation Checks"], accent: "zinc" },
    ],
    techStackGroups: [
      { group: "Backend & Adapter", items: ["NestJS", "Fastify 5", "TypeScript", "BullMQ"] },
      { group: "Data & Isolation", items: ["PostgreSQL 16", "Row-Level Security (RLS)", "Redis + Lua Scripts"] },
      { group: "Compliance & Features", items: ["TRAI DLT Sender-ID Routing", "Bulk CSV/SMS Shortening", "QR Studio", "API-Key Firewall"] },
      { group: "Testing", items: ["41 Unit Tests", "25 End-to-End Tests"] },
    ],
    individualContribution: [
      "Engineered the Fastify-backed redirect service and Redis lookup pipeline to keep hot-path resolution decoupled from analytics writes.",
      "Implemented PostgreSQL 16 Row-Level Security (RLS) policies and API-key telemetry firewall guards for strict multi-tenant data isolation.",
      "Built bulk CSV/SMS link generation pipelines with BullMQ background processing, QR code creation, and TRAI DLT Sender-ID routing rules.",
      "Authored unit and E2E test suites verifying rate limits, tenant boundary isolation, and bulk ingestion edge cases.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Application-layer WHERE clauses alone risk cross-tenant leaks if a single query omits a filter.",
        solution: "Enforced PostgreSQL 16 RLS policies bound to session tenant context so cross-tenant reads are blocked directly by the database engine.",
      },
      {
        challenge: "Concurrent burst clicks and bulk SMS jobs risked double-counting or exhausting API quotas.",
        solution: "Used atomic Redis Lua scripts for rate-limit and counter paths, and moved CSV batch processing and rollup writes into BullMQ worker queues.",
      },
    ],
    results: [
      { value: "66 Tests", label: "Unit + E2E Verified", detail: "41 unit specs + 25 E2E tests covering redirects, RLS isolation, and API guards." },
      { value: "PG16 RLS", label: "Database-Level Isolation", detail: "Zero reliance on app-only filtering; tenant boundaries enforced in PostgreSQL." },
      { value: "DLT Ready", label: "Bulk SMS & QR Workflows", detail: "Supports compliant Indian TRAI Sender-ID routing and CSV batch shortening." },
    ],
  },
  {
    id: "spectra-browser-infinity-scraper",
    order: 3,
    title: "SpectraBrowser MCP — Live Browser & QA Automation Server",
    category: "AI Agents & MCP",
    role: "Creator & Sole Architect · Open Source",
    timeline: "Aug 2026 – Dec 2026",
    description:
      "Extension-native Model Context Protocol (MCP) server exposing 100 registered browser interaction, DevTools CDP telemetry, RapidOCR (ONNX), self-healing click, and automated QA tools over a live authenticated Chrome session. Pairs with Infinity-Scraper (34 tools) for a 134-tool dual-server suite.",
    live: "https://github.com/virajverse/spectra-browser-mcp",
    github: "https://github.com/virajverse/spectra-browser-mcp",
    repoVisibility: "public",
    imageSrc: "/assets/projects-screenshots/flagship/spectra-browser-infinity-scraper/cover.webp",
    screenshots: [
      "/assets/projects-screenshots/flagship/spectra-browser-infinity-scraper/cover.webp",
      "/media/spectrabrowser-mcp-autonomous--1789039812.webp",
    ],
    skills: ["python", "fastapi", "mcp", "onnx", "websocket", "playwright", "openapi"],
    showSpectraMetricAudit: true,
    problemStatement:
      "Standard headless browser MCPs break on logged-in dashboards, rely on brittle CSS selectors, spam disk with screenshots, and give AI agents no network telemetry, self-healing click recovery, or human-in-the-loop safety prompts.",
    architectureSummary:
      "A Python FastMCP server + FastAPI OpenAPI bridge (port 8002) connects via WebSocket (`ws://127.0.0.1:8765/extension_ws`) to a Manifest V3 Chrome Extension running inside the user's real authenticated profile. Accessibility-tree `@ref` tags replace hardcoded selectors, RapidOCR runs locally via ONNX for visual fallback, and CDP captures request/TTFB/P95 latency telemetry with structure-preserving secret redaction.",
    architectureLayers: [
      { label: "AI Clients", items: ["Antigravity / Claude", "Open WebUI / Cursor", "OpenAPI 3.1 (Port 8002)"], accent: "indigo" },
      { label: "MCP Core (100 Tools)", items: ["17 Organized Tool Groups", "Accessibility @ref Engine", "Macros & Test Recorder"], accent: "emerald" },
      { label: "Bridge & Vision", items: ["Chrome MV3 Extension WS", "CDP Network Telemetry", "RapidOCR (ONNX) Ephemeral Vision"], accent: "amber" },
      { label: "Safety & Companion", items: ["session_ask_human Gate", "Secret Redaction", "Pairs w/ Infinity-Scraper (+34)"], accent: "zinc" },
    ],
    techStackGroups: [
      { group: "Core & Protocol", items: ["Python 3.10+", "FastMCP (MCP 1.x/2.x)", "FastAPI", "OpenAPI 3.1 Bridge"] },
      { group: "Browser Control", items: ["Chrome Extension Manifest V3", "WebSocket Bridge", "Chrome DevTools Protocol (CDP)"] },
      { group: "Vision & QA", items: ["RapidOCR (ONNX)", "Visual Pixel Diffing", "WCAG A11y Heuristic Audit", "P50/P95 Latency Reports"] },
      { group: " Companion Suite", items: ["Infinity-Scraper MCP (34 tools)", "134 Combined Registered Tools"] },
    ],
    individualContribution: [
      "Designed the entire extension-native WebSocket bridge architecture and Python FastMCP server from scratch, keeping MCP 1.x and 2.x compatibility.",
      "Built the 100-tool catalog across 17 groups: DOM `@ref` inspection, self-healing clicks (`browser_click_retry`, `element_fingerprint`), CDP forensics, macros, session memory, and isolated URL extraction.",
      "Added human-in-the-loop safety (`session_ask_human`) for destructive actions and structure-preserving secret redaction across network logs.",
      "Documented the complete tool evolution (43 → 46 → 99 → 100 tools) and published 1-click Windows/Linux setup scripts.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Dynamic React/Next.js re-renders constantly invalidate DOM element references mid-action.",
        solution: "Implemented semantic accessibility `@ref` snapshots combined with `element_fingerprint`, `relocate_element`, and `browser_click_fallback` recovery chains.",
      },
      {
        challenge: "Saving every screenshot to disk bloats storage and risks leaking sensitive session visuals.",
        solution: "Moved to ephemeral in-memory observation and RapidOCR (ONNX), with explicit storage audit and purge tools for disk hygiene.",
      },
      {
        challenge: "Tool count expanded rapidly across releases (46 → 100 tools in SpectraBrowser alone).",
        solution: "Documented the exact release progression: 46 was the Sep 2026 standalone v1.2 snapshot; current count is 100 SpectraBrowser + 34 Infinity-Scraper = 134 MCP tools.",
      },
    ],
    results: [
      { value: "100 Tools", label: "SpectraBrowser MCP", detail: "17 tool groups verified in current README & Dec 2026 commit history." },
      { value: "134 Total", label: "Dual-Server MCP Suite", detail: "100 SpectraBrowser + 34 Infinity-Scraper across both servers." },
      { value: "0 Disk Bytes", label: "Ephemeral Default Vision", detail: "In-memory accessibility @ref inspection and ONNX RapidOCR by default." },
    ],
  },
  {
    id: "infinity-scraper",
    order: 4,
    title: "Infinity-Scraper MCP — Async Scraping & OSINT Suite",
    category: "AI Agents & MCP",
    role: "Creator & Sole Architect · Open Source",
    timeline: "2026",
    description:
      "Dedicated 34-tool Model Context Protocol (MCP) server for high-speed web extraction, dynamic SPA rendering with a persistent Playwright BrowserPool (~1.8s), 3-tier anti-429 search failover, remote Office/PDF streaming, sitemap crawling, and OSINT/GEOINT lookups.",
    live: "https://github.com/virajverse/infinity-scraper",
    github: "https://github.com/virajverse/infinity-scraper",
    repoVisibility: "public",
    imageSrc: "/assets/projects-screenshots/flagship/spectra-browser-infinity-scraper/cover.webp",
    screenshots: [
      "/assets/projects-screenshots/flagship/spectra-browser-infinity-scraper/cover.webp",
      "/media/spectrabrowser-mcp-autonomous--1789039812.webp",
    ],
    skills: ["python", "fastapi", "mcp", "playwright", "openapi"],
    showSpectraMetricAudit: true,
    problemStatement:
      "AI agents doing research or lead enrichment hit rate limits (HTTP 429), empty client-rendered SPAs, slow cold-start browser launches, and bloated PDF/DOCX/XLSX downloads that choke context windows.",
    architectureSummary:
      "An async Python FastMCP server + OpenAPI bridge (port 8000) routes fast static pages over HTTP/TLS first, falls back to a singleton Playwright `BrowserPool` with ephemeral context isolation for dynamic SPAs, chains a 3-tier search failover (DuckDuckGo API → DDG Lite → Bing HTML), and streams Office/PDF/YouTube transcripts into compact Markdown and RAG-optimized chunks.",
    architectureLayers: [
      { label: "AI Clients", items: ["Open WebUI / Claude", "Cursor / LM Studio", "OpenAPI Bridge (Port 8000)"], accent: "indigo" },
      { label: "Extraction Tier", items: ["HTTP/TLS Fast Path", "Singleton BrowserPool (~1.8s)", "Schema / Table / FAQ Extractors"], accent: "emerald" },
      { label: "Document & Media", items: ["PDF / DOCX / XLSX Streaming", "Zero-GPU YouTube Transcripts", "RAG Token Chunker"], accent: "amber" },
      { label: "Intel & OSINT", items: ["3-Tier Search Failover", "DNS / Subdomain / WHOIS", "Wayback & GEOINT Lookups"], accent: "zinc" },
    ],
    techStackGroups: [
      { group: "Core & Protocol", items: ["Python 3.10+", "FastMCP (34 tools)", "FastAPI", "Pydantic v2"] },
      { group: "Scraping & Browser", items: ["Singleton Playwright BrowserPool", "Async HTTP/TLS Clients", "XML Sitemap / Gzip Parser"] },
      { group: "Documents & Search", items: ["Remote PDF / DOCX / XLSX Streamers", "YouTube Caption Extractor", "3-Tier Search Failover"] },
      { group: "OSINT & Diffing", items: ["crt.sh Subdomains", "DNS / RDAP / Tech Stack", "Wayback CDX", "Temporal Page Diff"] },
    ],
    individualContribution: [
      "Built the singleton Playwright `BrowserPool` architecture to eliminate per-request browser cold-starts and memory leaks under batch scraping.",
      "Implemented all 34 registered MCP tools spanning dynamic scraping, semantic schema extraction, Office/PDF streaming, RSS/Reddit parsing, RAG chunking, and public OSINT/GEOINT.",
      "Engineered the 3-tier search failover pipeline and zero-selector JSON-LD/OpenGraph schema fallback when CSS selectors shift.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Launching a fresh Chromium process per request took several seconds and spiked RAM.",
        solution: "Used a singleton persistent BrowserPool with isolated ephemeral browser contexts per call, bringing typical SPA renders down to ~1.8s.",
      },
      {
        challenge: "Single search engines frequently throttle automated agent research with HTTP 429 errors.",
        solution: "Built a 3-tier fallback chain (DuckDuckGo API → DuckDuckGo HTML Lite → Bing HTML) so research pipelines degrade gracefully.",
      },
    ],
    results: [
      { value: "34 Tools", label: "Registered MCP Catalog", detail: "Verified across 7 tool categories (scraping, search, docs, OSINT, GEOINT, diffing)." },
      { value: "~1.8s", label: "SPA Render Pool", detail: "Persistent singleton Playwright BrowserPool eliminates process cold-starts." },
      { value: "0 GPU", label: "Local & Lightweight", detail: "Captions, Office streaming, and RAG chunking run with zero paid cloud APIs." },
    ],
  },
  {
    id: "leadhunt-ai-crm-agent",
    order: 5,
    title: "LeadHunt — B2B AI CRM & SSE Copilot Agent",
    category: "AI Agents & MCP",
    role: "Full Stack & AI Engineer · Jupsoft Systems",
    timeline: "Sep 2026 – Present",
    description:
      "B2B sales intelligence CRM combining FastAPI, React 19, SQLAlchemy (37 database tables), automated website audits, ICP qualification, a streaming Server-Sent Events (SSE) copilot with 16 native CRM tools (+ 17 MCP tools), and consent/DNC guardrails.",
    live: "#",
    github: null,
    repoVisibility: "private",
    imageSrc: "/assets/projects-screenshots/flagship/leadhunt-ai-crm-agent/cover.webp",
    screenshots: [
      "/assets/projects-screenshots/flagship/leadhunt-ai-crm-agent/cover.webp",
      "/assets/projects-screenshots/flagship/leadhunt-ai-crm-agent/shot-1.webp",
      "/assets/projects-screenshots/flagship/leadhunt-ai-crm-agent/shot-2.webp",
      "/assets/projects-screenshots/flagship/leadhunt-ai-crm-agent/shot-3.webp",
      "/assets/projects-screenshots/flagship/leadhunt-ai-crm-agent/shot-4.webp",
      "/assets/projects-screenshots/flagship/leadhunt-ai-crm-agent/shot-5.webp",
      "/assets/projects-screenshots/flagship/leadhunt-ai-crm-agent/shot-6.webp",
      "/assets/projects-screenshots/flagship/leadhunt-ai-crm-agent/shot-7.webp",
      "/assets/projects-screenshots/flagship/leadhunt-ai-crm-agent/shot-8.webp",
      "/assets/projects-screenshots/flagship/leadhunt-ai-crm-agent/shot-9.webp",
      "/assets/projects-screenshots/flagship/leadhunt-ai-crm-agent/shot-10.webp",
    ],
    skills: ["python", "fastapi", "react", "ts", "sqlalchemy", "postgres", "mcp"],
    problemStatement:
      "Sales teams manually juggle spreadsheets, website audits, email drafting, and Do-Not-Contact compliance — while autonomous outreach bots risk sending unapproved or non-compliant messages to prospects.",
    architectureSummary:
      "A React 19 frontend communicates with an async FastAPI backend backed by 37 SQLAlchemy models. The built-in AI copilot streams real-time tool-call progress over Server-Sent Events (SSE), invokes 16 native CRM tools (paired with 17 MCP research tools), and enforces mandatory human review plus consent/DNC checks before any outreach is dispatched.",
    architectureLayers: [
      { label: "UI Layer", items: ["React 19 CRM Workspace", "Live SSE Copilot Panel", "Human Review Queue"], accent: "indigo" },
      { label: "API & Agent", items: ["FastAPI Async Server", "16 Native CRM Tools", "17 External MCP Tools"], accent: "emerald" },
      { label: "Data Model", items: ["37 SQLAlchemy Models", "ICP Scoring Engine", "Website Audit Records"], accent: "amber" },
      { label: "Safety & Ops", items: ["Consent / DNC Guardrails", "Approval Gate Before Send", "Audit Trail Logging"], accent: "zinc" },
    ],
    techStackGroups: [
      { group: "Frontend", items: ["React 19", "TypeScript", "SSE Streaming Client", "Tailwind CSS"] },
      { group: "Backend & AI", items: ["Python", "FastAPI", "Server-Sent Events (SSE)", "16 CRM Tools + 17 MCP Tools"] },
      { group: "Database", items: ["SQLAlchemy", "PostgreSQL / SQLite", "37 Relational Tables"] },
      { group: "Governance", items: ["Consent & DNC Guardrails", "Human-in-the-Loop Outreach Approval"] },
    ],
    individualContribution: [
      "Designed the relational schema across 37 SQLAlchemy models covering leads, companies, audits, ICP scores, campaigns, and consent/DNC records.",
      "Built the SSE-streaming copilot orchestration loop exposing 16 native CRM tools alongside 17 MCP tools for live enrichment and qualification.",
      "Implemented strict human-reviewed outreach approval workflows and DNC/consent guardrails to prevent accidental automated sends.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Long-running multi-step lead research and audit calls caused HTTP timeouts and blank UI spinners.",
        solution: "Switched the copilot response channel to Server-Sent Events (SSE) so users see live step-by-step tool execution and incremental results.",
      },
      {
        challenge: "AI-generated outreach can violate opt-out rules or send hallucinated claims.",
        solution: "Added deterministic DNC/consent checks in the backend send gate and required explicit human approval before outbound delivery.",
      },
    ],
    results: [
      { value: "37 Models", label: "SQLAlchemy Schema", detail: "Structured relational data layer for CRM, audits, campaigns & compliance." },
      { value: "33 Tools", label: "CRM + MCP Toolset", detail: "16 native CRM tools + 17 MCP tools orchestrated through an SSE copilot." },
      { value: "Human-Gated", label: "Safe Outreach", detail: "Consent and Do-Not-Contact guardrails enforced server-side before send." },
    ],
  },
  {
    id: "taliyo-complete-ecosystem",
    order: 6,
    title: "Taliyo Technologies — 6-App SaaS Ecosystem & SSO",
    category: "Multi-Tenant SaaS",
    role: "Lead Full-Stack Developer · Part-time (FT May 2025–Sep 2026)",
    timeline: "May 2025 – Present",
    description:
      "Unified six-application SaaS ecosystem powering Taliyo's agency storefront, operations admin, digital marketplace, store admin, centralized cross-subdomain SSO, and accounts dashboard across three isolated Supabase databases with MFA (AAL2) and Upstash Redis.",
    live: "https://taliyotechnologies.com",
    github: null,
    repoVisibility: "private",
    imageSrc: "/assets/projects-screenshots/flagship/taliyo-complete-ecosystem/cover.webp",
    screenshots: [
      "/assets/projects-screenshots/flagship/taliyo-complete-ecosystem/cover.webp",
      "/assets/projects-screenshots/flagship/taliyo-complete-ecosystem/shot-1.webp",
      "/assets/projects-screenshots/flagship/taliyo-complete-ecosystem/shot-2.webp",
      "/assets/projects-screenshots/flagship/taliyo-complete-ecosystem/shot-3.webp",
      "/assets/projects-screenshots/flagship/taliyo-complete-ecosystem/shot-4.webp",
      "/assets/projects-screenshots/flagship/taliyo-complete-ecosystem/shot-5.webp",
      "/assets/projects-screenshots/flagship/taliyo-complete-ecosystem/shot-6.webp",
      "/assets/projects-screenshots/flagship/taliyo-complete-ecosystem/shot-7.webp",
      "/assets/projects-screenshots/flagship/taliyo-complete-ecosystem/shot-8.webp",
      "/assets/projects-screenshots/flagship/taliyo-complete-ecosystem/shot-9.webp",
      "/assets/projects-screenshots/flagship/taliyo-complete-ecosystem/shot-10.webp",
      "/assets/projects-screenshots/flagship/taliyo-complete-ecosystem/shot-11.webp",
      "/assets/projects-screenshots/flagship/taliyo-complete-ecosystem/shot-12.webp",
    ],
    skills: ["next", "react", "ts", "node", "supabase", "postgres", "upstash", "cloudflare", "nvidia", "groq", "openai", "gemini"],
    problemStatement:
      "Growing from a single agency site into a digital products marketplace and internal operations suite caused fragmented logins, duplicated admin code, inconsistent billing/invoicing, and security risks across separate databases.",
    architectureSummary:
      "Consolidated six production web applications under a unified engineering architecture with centralized cross-subdomain Supabase Auth SSO, TOTP MFA (`aal2`) enforcement on privileged admin routes, three domain-isolated Supabase PostgreSQL databases, Upstash Redis caching, Cloudflare Turnstile bot protection, and multi-provider LLM failover across 5 providers.",
    architectureLayers: [
      { label: "6 Production Apps", items: ["Agency Storefront", "Agency Ops Admin", "Digital Marketplace + Store Admin", "Central SSO + Accounts Hub"], accent: "indigo" },
      { label: "Auth & Security", items: ["Cross-Subdomain Supabase SSO", "TOTP MFA (AAL2) Guards", "RBAC + Cloudflare Turnstile"], accent: "emerald" },
      { label: "Data & Cache", items: ["3 Isolated Supabase DBs", "PostgreSQL RLS Policies", "Upstash Redis Bus"], accent: "amber" },
      { label: "AI Layer", items: ["NVIDIA NIM · Groq · OpenAI", "Gemini · OpenRouter Failover", "Invoicing & Internal Copilots"], accent: "zinc" },
    ],
    techStackGroups: [
      { group: "Frontend & Apps", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "6 Subdomain Apps"] },
      { group: "Auth & Security", items: ["Supabase Auth SSO", "TOTP MFA (AAL2)", "RBAC", "Cloudflare Turnstile"] },
      { group: "Data & Caching", items: ["3 Isolated Supabase PostgreSQL DBs", "Row-Level Security", "Upstash Redis"] },
      { group: "AI & Automation", items: ["NVIDIA NIM", "Groq", "OpenAI", "Gemini", "OpenRouter"] },
    ],
    individualContribution: [
      "Led full-stack architecture and delivery across all six Taliyo applications (Full-time May 2025 – Sep 2026; continuing Part-time Sep 2026 – Present).",
      "Implemented centralized cross-subdomain SSO, TOTP MFA (`aal2`) guards for admin surfaces, strict RLS isolation, and automated invoicing/CRM workflows.",
      "Built the multi-provider LLM failover layer so internal copilots and content pipelines stay operational during single-provider rate limits or outages.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Users and staff had to log in separately across storefront, accounts, and admin subdomains.",
        solution: "Implemented centralized cross-subdomain Supabase Auth SSO with strict cookie scoping and `aal2` MFA verification on privileged portals.",
      },
      {
        challenge: "Single AI provider rate limits interrupted internal agency copilot and content automation jobs.",
        solution: "Built a multi-provider routing pool spanning NVIDIA NIM, Groq, OpenAI, Gemini, and OpenRouter with automatic failover.",
      },
    ],
    results: [
      { value: "6 Apps", label: "Unified SaaS Ecosystem", detail: "Storefront, ops admin, digital store, store admin, SSO, and accounts dashboard." },
      { value: "3 DBs", label: "Isolated Supabase Databases", detail: "Domain-segregated PostgreSQL schemas protected with RLS and AAL2 MFA." },
      { value: "5 LLMs", label: "Multi-Provider Failover", detail: "Automated routing across NVIDIA NIM, Groq, OpenAI, Gemini & OpenRouter." },
    ],
  },
  {
    id: "ezyadmission-edtech-platform",
    order: 7,
    title: "EzyAdmission — K-12 School Discovery & Admissions Marketplace",
    category: "Full-Stack Platform",
    role: "Full Stack Developer · Jupsoft Systems",
    timeline: "Sep 2026 – Present",
    description:
      "Large-scale K-12 school discovery and admissions marketplace spanning 425 active API endpoints, 78 Mongoose schemas + 2 user discriminators, a Delhi DoE points calculator, Razorpay checkout, Cloudflare Turnstile protection, and a 39-route permission-gated RBAC admin portal.",
    live: "https://ezyadmission.com",
    github: null,
    repoVisibility: "private",
    imageSrc: "/assets/projects-screenshots/flagship/ezyadmission-edtech-platform/cover.webp",
    screenshots: [
      "/assets/projects-screenshots/flagship/ezyadmission-edtech-platform/cover.webp",
      "/assets/projects-screenshots/flagship/ezyadmission-edtech-platform/shot-1.webp",
      "/assets/projects-screenshots/flagship/ezyadmission-edtech-platform/shot-2.webp",
      "/assets/projects-screenshots/flagship/ezyadmission-edtech-platform/shot-3.webp",
      "/assets/projects-screenshots/flagship/ezyadmission-edtech-platform/shot-4.webp",
      "/assets/projects-screenshots/flagship/ezyadmission-edtech-platform/shot-5.webp",
      "/assets/projects-screenshots/flagship/ezyadmission-edtech-platform/shot-6.webp",
    ],
    skills: ["next", "react", "node", "express", "mongo", "redis", "razorpay", "awsS3", "cloudflare"],
    problemStatement:
      "Parents navigating Delhi NCR school admissions face fragmented eligibility rules, manual DoE point calculations, outdated school galleries, and multi-portal application tracking across schools and operations admins.",
    architectureSummary:
      "A Next.js 14 storefront, school portal, and 39-route RBAC admin portal sit in front of an Express.js API exposing 425 active endpoints backed by MongoDB (78 Mongoose models + 2 user discriminators), Redis caching, AWS S3 WebP media assets, Razorpay payment integration, and Cloudflare Turnstile anti-bot checks.",
    architectureLayers: [
      { label: "Multi-Portal UI", items: ["Parent Discovery Portal", "School Self-Serve Portal", "39-Route RBAC Admin"], accent: "indigo" },
      { label: "API Surface", items: ["Express.js (425 Endpoints)", "Delhi DoE Points Calculator", "Cloudflare Turnstile"], accent: "emerald" },
      { label: "Data & Payments", items: ["MongoDB (80 Total Schemas)", "Redis Caching", "Razorpay Checkout & Receipts"], accent: "amber" },
      { label: "Media & Claims", items: ["AWS S3 WebP School Galleries", "School Claims Review Workflow", "Haversine Radius Discovery"], accent: "zinc" },
    ],
    techStackGroups: [
      { group: "Frontend", items: ["Next.js 14", "React", "Tailwind CSS", "Responsive Mobile-First UI"] },
      { group: "Backend", items: ["Node.js", "Express.js", "425 Active REST Endpoints", "39 RBAC Admin Route Keys"] },
      { group: "Data & Cache", items: ["MongoDB", "78 Mongoose Models + 2 Discriminators", "Redis"] },
      { group: "Integrations", items: ["Razorpay", "AWS S3 (WebP)", "Cloudflare Turnstile", "DoE Points Engine"] },
    ],
    individualContribution: [
      "Contributed features and operational workflows across parent, school, and 39-route permission-gated admin portals.",
      "Supported the Delhi DoE points calculator, school claim review flows, Razorpay checkout/receipt handling, and automated S3 WebP media synchronization pipelines.",
      "Helped maintain schema hygiene across 78 Mongoose models and 2 user discriminators with strict permission boundaries on admin actions.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Dozens of internal operations roles needed granular access without exposing sensitive school/payment data.",
        solution: "Enforced 39 explicit permission-gated admin route keys mapped directly to user roles on both UI navigation and backend handlers.",
      },
      {
        challenge: "High-resolution school campus images slowed mobile page loads across budget Android phones.",
        solution: "Built deterministic S3 WebP media migration and compression pipelines to serve fast, properly sized school logos, covers, and galleries.",
      },
    ],
    results: [
      { value: "425 APIs", label: "Active Endpoints", detail: "Full marketplace surface spanning discovery, claims, admissions & operations." },
      { value: "80 Schemas", label: "MongoDB Data Layer", detail: "78 Mongoose models plus 2 user discriminators for role segregation." },
      { value: "39 Routes", label: "RBAC Admin Keys", detail: "Fine-grained permission-gated operational controls with Razorpay + Turnstile." },
    ],
  },
  {
    id: "popwave-ai-article-writer",
    order: 8,
    title: "PopWave — Multi-Process AI Newsroom & Publishing Pipeline",
    category: "AI Automation",
    role: "Full Stack & AI Engineer · Jupsoft Systems",
    timeline: "Sep 2026 – Present",
    description:
      "Multi-process AI newsroom combining a reader portal, editorial studio, dual NVIDIA NIM article generation pipeline, automated SEO quality gates, WebP media optimization, and mandatory human editorial approval before publication.",
    live: "https://popwave.in",
    github: null,
    repoVisibility: "private",
    imageSrc: "/assets/projects-screenshots/flagship/popwave-ai-article-writer/cover.webp",
    screenshots: [
      "/assets/projects-screenshots/flagship/popwave-ai-article-writer/cover.webp",
      "/assets/projects-screenshots/flagship/popwave-ai-article-writer/shot-1.webp",
      "/assets/projects-screenshots/flagship/popwave-ai-article-writer/shot-2.webp",
      "/assets/projects-screenshots/flagship/popwave-ai-article-writer/shot-3.webp",
      "/assets/projects-screenshots/flagship/popwave-ai-article-writer/shot-4.webp",
      "/assets/projects-screenshots/flagship/popwave-ai-article-writer/shot-5.webp",
      "/assets/projects-screenshots/flagship/popwave-ai-article-writer/shot-6.webp",
    ],
    skills: ["next", "fastapi", "python", "nvidia", "postgres", "awsS3", "pytest"],
    problemStatement:
      "Digital newsrooms struggle to balance rapid drafting speed with factual review, SEO hygiene, and optimized media — naive single-prompt AI writers frequently ship thin, unformatted, or off-brand posts directly to readers.",
    architectureSummary:
      "Separates a fast Next.js 16 reader portal and editorial studio from a FastAPI AI worker pipeline running dual NVIDIA NIM model passes (drafting + critique/SEO gate). Articles pass automated metadata/SEO checks and WebP media processing, then wait in a human editorial approval queue backed by PostgreSQL before going live.",
    architectureLayers: [
      { label: "Portals", items: ["Next.js 16 Reader Portal", "Editorial Review Studio"], accent: "indigo" },
      { label: "AI Pipeline", items: ["FastAPI Orchestrator", "Dual NVIDIA NIM Model Passes", "Automated SEO Quality Gates"], accent: "emerald" },
      { label: "Media & Storage", items: ["WebP Image Processing", "PostgreSQL Content Store", "AWS S3 Storage"], accent: "amber" },
      { label: "Control", items: ["Human Approval Gate", "pytest Unit Verification"], accent: "zinc" },
    ],
    techStackGroups: [
      { group: "Frontend", items: ["Next.js 16", "React", "TypeScript", "Editorial Studio UI"] },
      { group: "AI & Backend", items: ["Python", "FastAPI", "Dual NVIDIA NIM Pipeline", "SEO Quality Gates"] },
      { group: "Data & Media", items: ["PostgreSQL", "AWS S3", "Automated WebP Pipeline"] },
      { group: "Testing", items: ["pytest (4 unit checks)"] },
    ],
    individualContribution: [
      "Worked across the multi-process separation between reader portal, editorial studio, and FastAPI AI generation workers.",
      "Implemented dual-pass NVIDIA NIM drafting/validation checks, SEO quality gates, and automated WebP asset processing.",
      "Integrated human editorial approval states so AI-drafted articles never bypass editor sign-off.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Single-pass LLM drafts produced inconsistent headings, weak metadata, and unverified claims.",
        solution: "Added a second validation/SEO gate pass plus a mandatory human approval queue before publishing to the live reader site.",
      },
      {
        challenge: "Heavy editorial media slowed reader article loads on mobile networks.",
        solution: "Converted uploads automatically into compressed WebP assets served via cloud storage.",
      },
    ],
    results: [
      { value: "2-Pass NIM", label: "AI Pipeline", detail: "Dual NVIDIA NIM workflow separates drafting from quality & SEO checks." },
      { value: "Human-Gated", label: "Editorial Control", detail: "Every generated piece requires editor approval prior to public release." },
      { value: "4 pytest", label: "Unit Checks", detail: "Automated verification covering core pipeline transformations." },
    ],
  },
  {
    id: "taliyo-creative-intelligence",
    order: 9,
    title: "DesignOS — Taliyo Creative Intelligence Telegram Agent",
    category: "AI Automation",
    role: "Creator & Lead Engineer · Taliyo Technologies",
    timeline: "2026",
    description:
      "Autonomous Telegram-first AI design assistant with 49 slash commands, six-angle campaign ideation, live festival/news context, brand-aware creative briefs, a 6-pool router across 14 unique NVIDIA NIM models, Turso/libSQL caching, and 1024×1024 FLUX.2 Klein 4B image generation.",
    live: "#",
    github: null,
    repoVisibility: "private",
    imageSrc: "/assets/projects-screenshots/flagship/taliyo-creative-intelligence/cover.webp",
    screenshots: [
      "/assets/projects-screenshots/flagship/taliyo-creative-intelligence/cover.webp",
      "/assets/projects-screenshots/flagship/taliyo-creative-intelligence/shot-1.webp",
      "/assets/projects-screenshots/flagship/taliyo-creative-intelligence/shot-2.webp",
      "/assets/projects-screenshots/flagship/taliyo-creative-intelligence/shot-3.webp",
      "/assets/projects-screenshots/flagship/taliyo-creative-intelligence/shot-4.webp",
      "/assets/projects-screenshots/flagship/taliyo-creative-intelligence/shot-5.webp",
      "/assets/projects-screenshots/flagship/taliyo-creative-intelligence/shot-6.webp",
      "/assets/projects-screenshots/flagship/taliyo-creative-intelligence/shot-7.webp",
      "/assets/projects-screenshots/flagship/taliyo-creative-intelligence/shot-8.webp",
      "/assets/projects-screenshots/flagship/taliyo-creative-intelligence/shot-9.webp",
    ],
    skills: ["ts", "node", "express", "nvidia", "turso", "vercel"],
    problemStatement:
      "Design and marketing teams waste hours researching upcoming festivals, trending news, brand color/typography rules, and drafting multi-angle campaign briefs inside fragmented tools before generating even one visual draft.",
    architectureSummary:
      "A webhook-driven TypeScript/Node.js service hosted on Vercel receives Telegram commands (49 total), checks Turso/libSQL edge cache for context and brand memory, routes LLM calls across 6 failover pools covering 14 unique NVIDIA NIM models, and invokes FLUX.2 Klein 4B to return 1024×1024 visual assets directly inside chat.",
    architectureLayers: [
      { label: "Interface", items: ["Telegram Bot Webhook", "49 Slash Commands", "Bilingual Creative Briefs"], accent: "indigo" },
      { label: "LLM Router", items: ["6 Failover Model Pools", "14 Unique NVIDIA NIM Models", "6-Angle Campaign Ideation"], accent: "emerald" },
      { label: "Context & Cache", items: ["Turso / libSQL Edge DB", "Festival & News Synthesis", "Brand Voice & Palette Memory"], accent: "amber" },
      { label: "Visual Engine", items: ["FLUX.2 Klein 4B", "1024×1024 Rendered Assets", "Color & Typography Specs"], accent: "zinc" },
    ],
    techStackGroups: [
      { group: "Runtime & Bot", items: ["TypeScript", "Node.js", "Express", "Telegram Bot Webhooks", "Vercel"] },
      { group: "AI & Image Gen", items: ["14 Unique NVIDIA NIM Models", "6-Pool Router", "FLUX.2 Klein 4B (1024×1024)"] },
      { group: "Database", items: ["Turso / libSQL Edge Cache", "Persistent Brand Memory"] },
    ],
    individualContribution: [
      "Architected the complete webhook-based Telegram agent with 49 commands covering holiday campaigns, live news briefs, palette/font recommendations, and asset generation.",
      "Built the 6-pool model router spanning 14 NVIDIA NIM models with graceful fallback to avoid rate-limit failures in production.",
      "Integrated Turso/libSQL caching to keep serverless Vercel cold-path responses fast while storing per-brand creative rules.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Serverless webhook timeouts occurred when a single NIM model endpoint throttled or slowed down.",
        solution: "Built a 6-pool failover router across 14 unique NVIDIA NIM models and cached recurring festival/brand context in Turso/libSQL.",
      },
      {
        challenge: "Generic image prompts produced off-brand posters lacking cohesive typography or palette cues.",
        solution: "Generated structured brand-aware creative briefs first (6 angles + color/font specs), then fed refined prompts to FLUX.2 Klein 4B.",
      },
    ],
    results: [
      { value: "49 Commands", label: "Telegram Agent Interface", detail: "End-to-end ideation, news/holiday briefs, palettes & image generation in chat." },
      { value: "6 Pools / 14", label: "NVIDIA NIM Routing", detail: "Failover pools spanning 14 unique models for resilient response delivery." },
      { value: "1024×1024", label: "FLUX.2 Klein 4B Renders", detail: "Direct chat delivery of brand-guided campaign concept images." },
    ],
  },
  {
    id: "verse-steering-wheel-cv",
    order: 10,
    title: "Verse Steering Wheel CV — Zero-Hardware Webcam Controller",
    category: "Computer Vision",
    role: "Creator & Sole Developer · Open Source",
    timeline: "2026",
    description:
      "Local, zero-cloud webcam computer-vision controller that tracks two-hand tilt and fist gestures via OpenCV and MediaPipe to emit low-latency racing-game keyboard inputs (`pynput` / Win32) with a transparent click-through HUD overlay.",
    live: "https://github.com/virajverse/Ashphalt-legends-steering-wheel",
    github: "https://github.com/virajverse/Ashphalt-legends-steering-wheel",
    repoVisibility: "public",
    imageSrc: "/assets/projects-screenshots/flagship/verse-steering-wheel-cv/cover.webp",
    screenshots: [
      "/assets/projects-screenshots/flagship/verse-steering-wheel-cv/cover.webp",
      "/media/verse-steering-wheel-computer--1789041180.jpg",
    ],
    skills: ["python", "opencv", "mediapipe"],
    problemStatement:
      "Physical PC steering wheels are expensive, bulky, and overkill for casual arcade racing sessions, while keyboard-only tapping lacks intuitive steering feel and visual feedback.",
    architectureSummary:
      "A threaded Python camera capture loop feeds live webcam frames into MediaPipe Hands for dual-hand landmark detection. Steering angle is computed from inter-hand tilt vector, left-fist maps to brake, right-fist triggers nitro, inputs fire locally via `pynput`/Win32, and a transparent click-through Windows HUD visualizes steering angle and active pedals with zero cloud dependency.",
    architectureLayers: [
      { label: "Capture", items: ["Threaded OpenCV Capture", "Local Webcam Stream", "Zero Cloud / Zero Network"], accent: "indigo" },
      { label: "CV Inference", items: ["MediaPipe Two-Hand Landmarks", "Tilt Angle Math", "Left/Right Fist Classification"], accent: "emerald" },
      { label: "OS Input", items: ["pynput Keyboard Events", "Win32 API Integration", "Deadzone & Smoothing"], accent: "amber" },
      { label: "Overlay", items: ["Transparent Click-Through HUD", "Real-Time Steering Gauge", "Brake / Nitro Indicators"], accent: "zinc" },
    ],
    techStackGroups: [
      { group: "Vision & Capture", items: ["Python", "OpenCV", "MediaPipe Hands", "Threaded Frame Pipeline"] },
      { group: "OS Integration", items: ["pynput", "Win32 Click-Through Overlay API"] },
      { group: "Runtime", items: ["100% Local Processing", "Zero Cloud Dependency"] },
    ],
    individualContribution: [
      "Built the complete threaded OpenCV capture + MediaPipe dual-hand tracking pipeline from scratch.",
      "Implemented ergonomic gesture mappings (two-hand steering tilt, left-fist brake, right-fist nitro) tuned for responsive keyboard-driven racers.",
      "Engineered the transparent click-through Windows HUD so players see real-time steering telemetry without blocking game focus or mouse clicks.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Blocking webcam reads inside the main gesture loop introduced noticeable input lag.",
        solution: "Decoupled frame capture onto a dedicated background thread so gesture evaluation always reads the latest frame.",
      },
      {
        challenge: "A normal overlay window steals keyboard focus or blocks mouse clicks inside fullscreen games.",
        solution: "Configured Win32 extended window styles for a topmost, transparent, click-through HUD overlay.",
      },
    ],
    results: [
      { value: "100% Local", label: "Zero Cloud Dependency", detail: "All CV inference and input synthesis run locally on CPU with no API keys." },
      { value: "Threaded", label: "Low-Latency Capture", detail: "Dedicated capture thread prevents frame queuing lag during gameplay." },
      { value: "Click-Through", label: "Native Win32 HUD", detail: "Transparent steering/brake/nitro overlay never steals game focus." },
    ],
  },
  {
    id: "taliyo-neural-3d-ui",
    order: 11,
    title: "Taliyo Neural 3D UI — Universe #1 Brain Telemetry Console",
    category: "3D & WebGL",
    role: "Creator & Frontend Graphics Engineer · Open Source",
    timeline: "2025 – 2026",
    description:
      "Interactive browser-based Three.js / WebGL 3D brain visualization mapping 13 cognitive subsystems, 34 animated neural pathways with signal packets, 9 selectable cognitive states, HUD boot console, and optional webcam MediaPipe hand-gesture navigation.",
    live: "https://versebrain.vercel.app",
    github: "https://github.com/virajverse/Universe-No-1-Brain-Ui",
    repoVisibility: "public",
    imageSrc: "/assets/projects-screenshots/flagship/taliyo-neural-3d-ui/cover.webp",
    screenshots: [
      "/assets/projects-screenshots/flagship/taliyo-neural-3d-ui/cover.webp",
      "/assets/projects-screenshots/flagship/taliyo-neural-3d-ui/shot-1.webp",
      "/assets/projects-screenshots/flagship/taliyo-neural-3d-ui/shot-2.webp",
      "/assets/projects-screenshots/flagship/taliyo-neural-3d-ui/shot-3.webp",
      "/assets/projects-screenshots/flagship/taliyo-neural-3d-ui/shot-4.webp",
      "/assets/projects-screenshots/flagship/taliyo-neural-3d-ui/shot-5.webp",
      "/assets/projects-screenshots/flagship/taliyo-neural-3d-ui/shot-6.webp",
      "/assets/projects-screenshots/flagship/taliyo-neural-3d-ui/shot-7.webp",
    ],
    skills: ["three", "js", "mediapipe", "vercel"],
    problemStatement:
      "Abstract AI and cognitive architecture concepts are hard to explore in flat diagrams — needed an interactive, responsive WebGL visualization that works smoothly on desktop and mobile with optional touchless navigation.",
    architectureSummary:
      "Built directly with Three.js, custom GLSL shaders, and modular JavaScript rendering 13 mapped subsystems, 34 animated pathways with traveling signal packets, and 9 state presets. Includes adaptive desktop/mobile render paths, orbit/zoom controls, and optional browser-side MediaPipe webcam hand-gesture controls.",
    architectureLayers: [
      { label: "Rendering", items: ["Three.js + WebGL", "Custom GLSL Shaders", "Adaptive Mobile Path"], accent: "indigo" },
      { label: "Data Topology", items: ["13 Cognitive Subsystems", "34 Animated Pathways", "9 State Presets"], accent: "emerald" },
      { label: "Interaction", items: ["Orbit / Zoom Controls", "HUD Boot Console", "Optional MediaPipe Gestures"], accent: "amber" },
    ],
    techStackGroups: [
      { group: "Graphics", items: ["Three.js", "WebGL", "GLSL Shaders", "JavaScript"] },
      { group: "Input & Hosting", items: ["MediaPipe Hands (Optional)", "Vercel Edge Hosting"] },
    ],
    individualContribution: [
      "Created the interactive 3D brain topology, custom GLSL shaders, traveling signal packets, and 9 selectable cognitive presets.",
      "Implemented responsive desktop/mobile rendering paths plus optional webcam hand-gesture navigation.",
    ],
    challengesAndSolutions: [
      {
        challenge: "High particle/shader overhead can drop frame rates on lower-end laptops and mobile browsers.",
        solution: "Added separate responsive rendering paths and kept controls smoothly responsive across viewport sizes.",
      },
    ],
    results: [
      { value: "13 / 34", label: "Regions & Pathways", detail: "13 mapped cognitive subsystems connected by 34 animated signal routes." },
      { value: "9 States", label: "Interactive Presets", detail: "Instant switching across cognitive modes with HUD telemetry overlays." },
      { value: "Live Demo", label: "Public WebGL App", detail: "Deployed live at versebrain.vercel.app with full public GitHub source." },
    ],
  },
];

const PUBLIC_GITHUB_REPOS = new Set([
  "virajverse/spectra-browser-mcp",
  "virajverse/infinity-scraper",
  "virajverse/ashphalt-legends-steering-wheel",
  "virajverse/universe-no-1-brain-ui",
  "virajverse/virajverseportfolio",
]);

function isAllowedPublicRepo(url?: string | null): boolean {
  if (!url) return false;
  const normalized = url.trim().toLowerCase().replace(/\/+$/, "");
  for (const slug of Array.from(PUBLIC_GITHUB_REPOS)) {
    if (normalized === `https://github.com/${slug}`) return true;
  }
  return false;
}

/**
 * Preserves ALL fields saved in the Admin Panel (Supabase) as the source of truth:
 * title, category, description, live, github, imageSrc, screenshots, skills, highlights, order.
 * Only enriches the project with MNC case-study sections that don't exist in the DB schema yet.
 */
export function mergeWithVerifiedProject(dbRow: Partial<PortfolioProject> & { id: string }): PortfolioProject {
  const verified = VERIFIED_PROJECTS.find((p) => p.id === dbRow.id);
  const publicGithub = isAllowedPublicRepo(dbRow.github) ? dbRow.github!.trim() : null;
  const base: PortfolioProject = {
    id: dbRow.id,
    title: dbRow.title ?? verified?.title ?? dbRow.id,
    category: dbRow.category ?? verified?.category ?? "Project",
    description: dbRow.description ?? verified?.description ?? "",
    live: dbRow.live ?? verified?.live ?? "#",
    github: publicGithub,
    repoVisibility: publicGithub ? "public" : "private",
    imageSrc:
      dbRow.imageSrc && dbRow.imageSrc.trim() !== ""
        ? dbRow.imageSrc
        : verified?.imageSrc ?? null,
    screenshots:
      Array.isArray(dbRow.screenshots) && dbRow.screenshots.length > 0
        ? dbRow.screenshots
        : verified?.screenshots ?? [],
    skills:
      Array.isArray(dbRow.skills) && dbRow.skills.length > 0
        ? dbRow.skills
        : verified?.skills ?? [],
    highlights: Array.isArray(dbRow.highlights) ? dbRow.highlights : [],
    order: typeof dbRow.order === "number" ? dbRow.order : verified?.order ?? 99,
  };

  if (!verified) {
    return base;
  }

  return {
    ...base,
    role: verified.role,
    timeline: verified.timeline,
    problemStatement: verified.problemStatement,
    architectureSummary: verified.architectureSummary,
    architectureLayers: verified.architectureLayers,
    techStackGroups: verified.techStackGroups,
    individualContribution: verified.individualContribution,
    challengesAndSolutions: verified.challengesAndSolutions,
    results: verified.results,
    showSpectraMetricAudit: verified.showSpectraMetricAudit,
  };
}
