import os
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT_PDF = ROOT / "public" / "resume" / "Viraj_Srivastav_ATS_CV.pdf"
OUT_WEBP = ROOT / "public" / "resume" / "ats-cv-preview.webp"
TEMP_PNG = ROOT / "public" / "resume" / "_ats_page1_tmp.png"

HTML = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Viraj Srivastav — ATS CV</title>
<style>
  @page {
    size: A4 portrait;
    margin: 10mm 12mm 10mm 12mm;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    color: #111827;
    background: #ffffff;
    font-size: 8.6pt;
    line-height: 1.34;
  }
  header {
    text-align: center;
    border-bottom: 1.6px solid #111827;
    padding-bottom: 6px;
    margin-bottom: 8px;
  }
  h1 {
    font-size: 17.5pt;
    letter-spacing: 0.04em;
    font-weight: 800;
    color: #09090b;
  }
  .subtitle {
    font-size: 9.2pt;
    font-weight: 600;
    color: #3730a3;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    margin-top: 1px;
  }
  .contact {
    font-size: 8.1pt;
    color: #374151;
    margin-top: 4px;
    line-height: 1.4;
  }
  .contact a { color: #111827; text-decoration: none; }
  h2 {
    font-size: 9.1pt;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #09090b;
    border-bottom: 1px solid #cbd5e1;
    padding-bottom: 1.5px;
    margin-top: 9px;
    margin-bottom: 4.5px;
  }
  p { margin-bottom: 3px; color: #1f2937; }
  .metrics {
    font-size: 8.2pt;
    font-weight: 600;
    color: #1e293b;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    padding: 4px 8px;
    border-radius: 3px;
  }
  .skill-row {
    margin-bottom: 2.2px;
    font-size: 8.3pt;
  }
  .skill-row strong { color: #09090b; }
  .entry {
    margin-bottom: 6px;
    page-break-inside: avoid;
  }
  .entry-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }
  .entry-title {
    font-size: 8.95pt;
    font-weight: 700;
    color: #09090b;
  }
  .entry-meta {
    font-size: 7.9pt;
    color: #475569;
    font-weight: 600;
    white-space: nowrap;
  }
  .entry-sub {
    font-size: 8.2pt;
    color: #3730a3;
    font-weight: 600;
    margin-bottom: 1.5px;
  }
  .entry-sub-muted {
    font-size: 7.8pt;
    color: #4b5563;
    font-style: italic;
    margin-bottom: 1.5px;
  }
  ul {
    margin-left: 14px;
    margin-top: 1.5px;
  }
  li {
    margin-bottom: 1.8px;
    font-size: 8.3pt;
    color: #1f2937;
  }
  .proj-tech {
    font-size: 7.8pt;
    color: #475569;
    font-style: italic;
    margin-bottom: 1.5px;
  }
  .cert-list {
    margin-left: 14px;
  }
  .note {
    font-size: 7.65pt;
    color: #475569;
    background: #f8fafc;
    border-left: 2.5px solid #4f46e5;
    padding: 3px 7px;
    margin-top: 3px;
  }
  .page-break {
    page-break-before: always;
  }
</style>
</head>
<body>

<header>
  <h1>VIRAJ SRIVASTAV</h1>
  <div class="subtitle">Full-Stack &amp; AI Systems Engineer</div>
  <div class="contact">
    Delhi, India &nbsp;|&nbsp; Open to Full-Stack &amp; AI Systems Roles &nbsp;|&nbsp; +91 7042793133 &nbsp;|&nbsp; <a href="mailto:virajsrivastav016@gmail.com">virajsrivastav016@gmail.com</a><br />
    Portfolio: <a href="https://virajverseportfolio.vercel.app">virajverseportfolio.vercel.app</a> &nbsp;|&nbsp;
    LinkedIn: <a href="https://linkedin.com/in/viraj-srivastav">linkedin.com/in/viraj-srivastav</a> &nbsp;|&nbsp;
    GitHub: <a href="https://github.com/virajverse">github.com/virajverse</a>
  </div>
</header>

<h2>Professional Summary</h2>
<p>
  Full-Stack &amp; AI Systems Engineer with 3+ years of hands-on building experience designing multi-tenant SaaS platforms, Model Context Protocol (MCP) agent runtimes, browser automation, and resilient LLM pipelines. Experienced across TypeScript, Next.js, React, NestJS, Python, FastAPI, PostgreSQL (RLS), Redis, MongoDB, and AWS. Owns production software end-to-end from schema architecture and security boundaries to fast, accessible user interfaces.
</p>
<div class="metrics">
  Verified Engineering Metrics: 10+ Flagship Systems Audited &nbsp;|&nbsp; 425 Active EzyAdmission API Endpoints &nbsp;|&nbsp; 134 Registered MCP Tools (100 SpectraBrowser + 34 Infinity-Scraper) &nbsp;|&nbsp; 325 Jest Tests (Blogary)
</div>

<h2>Technical Skills</h2>
<div class="skill-row"><strong>AI, Agents &amp; MCP:</strong> Model Context Protocol (MCP), FastMCP, Multi-Provider LLM Routing &amp; Failover, RAG (TF-IDF / pgvector), NVIDIA NIM, OpenAI, Gemini, Groq, OpenRouter, Ollama, ONNX / RapidOCR, MediaPipe, OpenCV</div>
<div class="skill-row"><strong>Backend &amp; APIs:</strong> Python, FastAPI, TypeScript, JavaScript, Node.js, NestJS, Express.js, Fastify, REST / OpenAPI 3.1, WebSockets, Server-Sent Events (SSE), BullMQ</div>
<div class="skill-row"><strong>Frontend &amp; UI:</strong> Next.js (14–16), React (18–19), Vite, Tailwind CSS, Three.js / WebGL / GLSL, GSAP, Framer Motion, Chrome Extension MV3</div>
<div class="skill-row"><strong>Databases &amp; Cloud:</strong> PostgreSQL (Row-Level Security), Supabase Auth SSO &amp; MFA (AAL2), Redis &amp; Upstash Redis (Lua), MongoDB (Mongoose), SQLite, Turso / libSQL, Prisma, SQLAlchemy, AWS (S3, SES, CloudWatch), Docker, Nginx, PM2, Vercel, Cloudflare Turnstile, GitHub Actions</div>
<div class="skill-row"><strong>Testing &amp; QA:</strong> Playwright, Jest, pytest, Cypress, Automated SEO &amp; Accessibility Audits</div>

<h2>Professional Employment</h2>

<div class="entry">
  <div class="entry-head">
    <span class="entry-title"><a href="https://jupsoft.com" style="color:#09090b;text-decoration:none;">Jupsoft Systems</a> (jupsoft.com) — Full Stack Developer (Full-time)</span>
    <span class="entry-meta">Sep 2026 – Present | Delhi, India</span>
  </div>
  <ul>
    <li><strong>Blogary CMS (blogary.jupsoft.com):</strong> Engineered a multi-tenant headless CMS (Next.js 16, NestJS 11, Prisma 6, PostgreSQL, Redis) with dynamic tenant registry, 5-stage RBAC editorial workflows, TipTap editor, presigned S3 WebP media uploads, HMAC-SHA256 cache-revalidation webhooks, a 52-tool FastMCP admin server, and 325 passing Jest tests (27 spec files).</li>
    <li><strong>Shortly Link Telemetry (go.jupsoft.com):</strong> Built a high-throughput URL shortener and redirect telemetry engine with NestJS, Fastify 5, PostgreSQL 16 Row-Level Security (RLS), Redis Lua atomic scripts, BullMQ, bulk CSV/SMS shortening, QR studio, TRAI DLT Sender-ID routing, and API-key firewall (41 unit + 25 E2E tests).</li>
    <li><strong>EzyAdmission (ezyadmission.com):</strong> Contributed to a K-12 school discovery and admissions marketplace spanning 425 active REST API endpoints, 78 Mongoose schemas + 2 user discriminators, a Delhi DoE points calculator, Razorpay checkout, Cloudflare Turnstile, and a 39-route permission-gated RBAC admin portal.</li>
    <li><strong>PopWave &amp; LeadHunt:</strong> Worked on PopWave's multi-process AI newsroom (Next.js 16, FastAPI, dual NVIDIA NIM pipeline, SEO gates, human editorial approval) and LeadHunt B2B AI CRM (FastAPI, React 19, 37 SQLAlchemy models, 16 native CRM + 17 MCP tools via SSE copilot with consent/DNC guardrails).</li>
  </ul>
</div>

<div class="entry">
  <div class="entry-head">
    <span class="entry-title">Taliyo Technologies — Lead Full-Stack Developer (Part-time)</span>
    <span class="entry-meta">May 2025 – Present | Delhi, India</span>
  </div>
  <div class="entry-sub-muted">Prior phase: Full-time from May 2025 – Sep 2026; transitioned to Part-time upon joining Jupsoft Systems full-time.</div>
  <ul>
    <li>Led engineering across a six-application SaaS ecosystem covering the agency storefront, operations admin, digital marketplace, store admin, centralized SSO hub, and accounts dashboard across three isolated Supabase PostgreSQL databases.</li>
    <li>Implemented cross-subdomain Supabase Auth SSO, TOTP MFA (AAL2) admin guards, strict RBAC/RLS isolation, Upstash Redis caching, invoicing/CRM workflows, and Cloudflare Turnstile bot protection.</li>
    <li>Architected multi-provider LLM routing and failover pools spanning NVIDIA NIM, Groq, OpenAI, Gemini, and OpenRouter for internal copilots and content automation.</li>
  </ul>
</div>

<div class="entry">
  <div class="entry-head">
    <span class="entry-title">V5 IT Solution — Graphic Designer (UI Assets &amp; UX)</span>
    <span class="entry-meta">2023 – 2024 | Delhi, India</span>
  </div>
  <ul>
    <li>Created production UI assets, visual systems, and brand creatives using Figma, Photoshop, and Canva while supporting responsive UX layout consistency.</li>
  </ul>
</div>

<h2>Independent Freelance Practice</h2>

<div class="entry">
  <div class="entry-head">
    <span class="entry-title">Freelance Full-Stack Developer — Client SaaS &amp; Web Products</span>
    <span class="entry-meta">2023 – May 2025 | Delhi, India</span>
  </div>
  <ul>
    <li>Delivered 10+ MERN, Next.js, and WordPress client products featuring live WebSocket dashboards, mobile-first layouts, image/CDN optimization, PostgreSQL RLS schemas, REST APIs, CRM/invoicing workflows, and CI/CD pipelines on Vercel and AWS.</li>
  </ul>
</div>

<div class="page-break"></div>

<h2>Selected Engineering &amp; AI Systems Projects</h2>

<div class="entry">
  <div class="entry-head">
    <span class="entry-title">SpectraBrowser MCP — Live Browser &amp; QA Automation Server</span>
    <span class="entry-meta">github.com/virajverse/spectra-browser-mcp</span>
  </div>
  <div class="proj-tech">Python 3.10+ · FastMCP · FastAPI · Chrome Extension MV3 · WebSocket · CDP · RapidOCR (ONNX)</div>
  <ul>
    <li>Extension-native MCP server exposing 100 registered tools across 17 groups inside an authenticated Chrome profile via WebSocket (port 8765) and OpenAPI 3.1 bridge (port 8002).</li>
    <li>Replaces fragile CSS selectors with ephemeral in-memory accessibility @ref tags, self-healing click recovery (element_fingerprint / relocate_element), CDP P50/P95 latency forensics with secret redaction, macros/test recorder, and human-in-the-loop safety gates (session_ask_human).</li>
  </ul>
</div>

<div class="entry">
  <div class="entry-head">
    <span class="entry-title">Infinity-Scraper MCP — Async Scraping &amp; OSINT Intelligence Suite</span>
    <span class="entry-meta">github.com/virajverse/infinity-scraper</span>
  </div>
  <div class="proj-tech">Python 3.10+ · FastMCP · Playwright BrowserPool · Pydantic v2 · OpenAPI 3.1</div>
  <ul>
    <li>Dedicated 34-tool MCP server using a persistent singleton Playwright BrowserPool (~1.8s SPA renders), 3-tier anti-429 search failover (DDG API → DDG Lite → Bing HTML), zero-GPU YouTube captions, remote PDF/DOCX/XLSX streaming, sitemap crawling, RAG chunking, and OSINT/GEOINT lookups.</li>
  </ul>
  <div class="note">
    <strong>Tool Count Verification (134 vs 46 Tools):</strong> Earlier Sep 2026 standalone SpectraBrowser v1.2 docs referenced 46 tools (Aug 2026 v1.0: 43). SpectraBrowser expanded to 99 tools (Oct 2026) and 100 tools (Dec 2026). Combined with Infinity-Scraper (34 tools), the current verified suite totals <strong>134 registered MCP tools</strong>.
  </div>
</div>

<div class="entry">
  <div class="entry-head">
    <span class="entry-title">DesignOS — Taliyo Creative Intelligence Telegram Agent</span>
    <span class="entry-meta">github.com/virajverse/GraphicDeisgnerHolidayAGent</span>
  </div>
  <div class="proj-tech">TypeScript · Node.js · Express · NVIDIA NIM · FLUX.2 Klein 4B · Turso / libSQL · Vercel</div>
  <ul>
    <li>Webhook-driven Telegram AI design assistant with 49 slash commands, six-angle campaign ideation, live festival/news context, brand memory, and color/typography specifications.</li>
    <li>Routes inference across 6 failover pools covering 14 unique NVIDIA NIM models with Turso edge caching and generates 1024×1024 campaign concept assets via FLUX.2 Klein 4B.</li>
  </ul>
</div>

<div class="entry">
  <div class="entry-head">
    <span class="entry-title">Verse Steering Wheel CV — Zero-Hardware Webcam Controller</span>
    <span class="entry-meta">github.com/virajverse/Ashphalt-legends-steering-wheel</span>
  </div>
  <div class="proj-tech">Python · OpenCV · MediaPipe Hands · pynput · Win32 API</div>
  <ul>
    <li>100% local webcam computer-vision racing controller using threaded OpenCV frame capture and two-hand MediaPipe landmark tracking (tilt steering, left-fist brake, right-fist nitro) with a transparent click-through Win32 HUD overlay.</li>
  </ul>
</div>

<div class="entry">
  <div class="entry-head">
    <span class="entry-title">Taliyo Neural 3D UI — Universe #1 Brain Telemetry Console</span>
    <span class="entry-meta">versebrain.vercel.app</span>
  </div>
  <div class="proj-tech">Three.js · WebGL · GLSL Shaders · MediaPipe · JavaScript · Vercel</div>
  <ul>
    <li>Interactive 3D browser brain visualization mapping 13 cognitive subsystems, 34 animated neural pathways with signal packets, 9 selectable cognitive presets, responsive desktop/mobile render paths, and optional webcam hand-gesture controls.</li>
  </ul>
</div>

<h2>Additional Production SaaS Platforms</h2>
<ul>
  <li><strong>Blogary CMS (blogary.jupsoft.com):</strong> Multi-tenant headless CMS (Next.js 16, NestJS 11, Prisma, PostgreSQL, Redis, S3 WebP, 52-tool MCP server, 325 Jest tests). Repo: github.com/virajverse/jupsoft-centralized-blog-platform</li>
  <li><strong>Shortly (go.jupsoft.com):</strong> Multi-tenant link telemetry platform with Fastify, PostgreSQL 16 RLS, Redis Lua, BullMQ, TRAI DLT SMS routing, QR studio, and API firewall. (Private / NDA)</li>
  <li><strong>EzyAdmission (ezyadmission.com):</strong> K-12 school discovery &amp; admission marketplace with 425 API endpoints, 80 Mongoose schemas, Delhi DoE calculator, Razorpay, and 39 RBAC admin routes. (Private / NDA)</li>
  <li><strong>LeadHunt AI CRM:</strong> B2B CRM with FastAPI, React 19, 37 SQLAlchemy models, 16 CRM + 17 MCP SSE copilot tools, and consent/DNC guardrails. (Private / NDA)</li>
  <li><strong>PopWave (popwave.in):</strong> Multi-process AI newsroom with dual NVIDIA NIM drafting/critique pipeline, SEO quality gates, WebP processing, and human approval workflow. (Private / NDA)</li>
</ul>

<h2>Education &amp; Self-Taught Engineering Track</h2>

<div class="entry">
  <div class="entry-head">
    <span class="entry-title">B.Com (Honours) — School of Open Learning, University of Delhi</span>
    <span class="entry-meta">Pursuing · Expected 2028</span>
  </div>
  <div class="entry-sub-muted">Open / Distance Learning programme pursued alongside full-time software engineering.</div>
</div>

<div class="entry">
  <div class="entry-head">
    <span class="entry-title">Class XII (Commerce) — Sarvodaya Bal Vidyalaya, Delhi</span>
    <span class="entry-meta">Completed 2023</span>
  </div>
</div>

<div class="entry">
  <div class="entry-head">
    <span class="entry-title">Self-Taught Software &amp; AI Engineering Track</span>
    <span class="entry-meta">2022 – Present</span>
  </div>
  <ul>
    <li>Continuous project-driven study across full-stack TypeScript/Python architecture, PostgreSQL RLS, FastMCP agent servers, multi-LLM routing, and local computer vision.</li>
  </ul>
</div>

<h2>Certifications</h2>
<ul class="cert-list">
  <li><strong>Full-Stack Web Development</strong> — freeCodeCamp (2024)</li>
  <li><strong>Cloud Essentials</strong> — IBM Cognitive Class (2024)</li>
  <li><strong>Jest &amp; Cypress Testing</strong> — Test Automation University (2024)</li>
  <li><strong>MongoDB Basics</strong> — MongoDB University (2023)</li>
</ul>

</body>
</html>
"""

def main():
    OUT_PDF.parent.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1000, "height": 1414}, device_scale_factor=1.5)
        page.set_content(HTML, wait_until="load")
        page.pdf(
            path=str(OUT_PDF),
            format="A4",
            print_background=True,
            margin={"top": "10mm", "right": "12mm", "bottom": "10mm", "left": "12mm"},
        )
        # Render crisp page 1 preview ONLY (exact match to PDF page 1)
        page.set_viewport_size({"width": 900, "height": 1272})
        page.add_style_tag(content="body { padding: 38px 44px !important; background: #fff !important; font-size: 9.2pt !important; line-height: 1.42 !important; } .page-break, .page-break ~ * { display: none !important; }")
        page.screenshot(path=str(TEMP_PNG), full_page=False)
        browser.close()

    with Image.open(TEMP_PNG) as im:
        im_rgb = im.convert("RGB")
        im_rgb.thumbnail((1200, 1700))
        im_rgb.save(OUT_WEBP, "WEBP", quality=86)
    if TEMP_PNG.exists():
        TEMP_PNG.unlink()

    size_kb = max(1, round(OUT_PDF.stat().st_size / 1024))
    print(f"PDF generated: {OUT_PDF} ({size_kb} KB)")
    print(f"Preview generated: {OUT_WEBP} ({round(OUT_WEBP.stat().st_size / 1024)} KB)")

if __name__ == "__main__":
    main()
