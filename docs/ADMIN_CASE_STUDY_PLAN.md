# VirajVerse Portfolio — Session Handoff & Admin Panel Plan

Date: 2026-12-22
Repository: `https://github.com/virajverse/VirajVersePortfolio` (branch: `main`)

---

## 1. Completed & Already Pushed

| Commit | Summary |
| :--- | :--- |
| `8a0badf` | Synced experience timeline (Jupsoft Systems Sep 2026–Present FT, Taliyo Technologies May 2025–Present PT / May 2025–Sep 2026 FT, V5 IT Solution 2023–2024, Freelance 2023–May 2025), education (B.Com Hons SOL DU Expected 2028, Class XII 2023), regenerated 2-page ATS CV PDF (`102 KB`) + preview image, added 10+ case studies with architecture diagrams & SpectraBrowser `134 vs 46` release history, added `docs/GITHUB_PROFILE_README.md`, added `jupsoft.com` links, and fixed `/resume` zoom lightbox (portal + scroll + zoom controls). |
| `58c6b5d` | Removed unnecessary meta badges and internal commentary (`Synced:` pill, `Track 01/02/03`, `codebase-audited`, `legacy 180+`, etc.) across Resume, Experience, About, Case Studies, and ATS CV. |
| `cdb051b` | Fixed Supabase precedence so Admin Panel (`imageSrc`, `title`, `description`, `category`, `screenshots`, `skills`, `highlights`, `live`, `order`) is never overwritten by hardcoded `verified-projects.ts` data. |
| `2365c62` | Used only Admin Panel `github` links for source code visibility and simplified labels to `Public` / `Private`. |
| `8c830b5` | Set allowlist so **only the 5 confirmed open-source repos** show as `Public`; all other projects show as `Private` across portfolio, README, and ATS CV. |

### Confirmed Ground Truth Rules
- **Only 5 Public GitHub Repos:**
  1. `virajverse/spectra-browser-mcp` (**SpectraBrowser MCP**)
  2. `virajverse/infinity-scraper` (**Infinity-Scraper MCP**)
  3. `virajverse/Ashphalt-legends-steering-wheel` (**Verse Steering Wheel CV**)
  4. `virajverse/Universe-No-1-Brain-Ui` (**Taliyo Neural 3D UI**)
  5. `virajverse/VirajVersePortfolio` (**VirajVersePortfolio**)
- **All Other Projects are Private:** Blogary, Shortly, LeadHunt, Taliyo Technologies, EzyAdmission, PopWave, DesignOS.
- **Company Links:** Both `https://jupsoft.com` and `https://taliyotechnologies.com` are linked across About, Classic 3D About, Hero, Experience cards, Footer, JSON-LD, READMEs, and ATS CV.
- **SpectraBrowser Tool Count (`134 vs 46`):**
  - Aug 2026 (`v1.0`): 43 tools
  - Sep 2026 (`v1.2`): 46 tools (source of older references)
  - Oct 2026 (`v2.0`): 99 tools
  - Dec 2026 (Current): 100 SpectraBrowser + 34 Infinity-Scraper = **134 total MCP tools**
- **Copy Style:** Keep all UI copy clean and natural — no `Synced`, `audited`, `Track 01`, or defensive labels.
- **Resume Zoom Lightbox:** Rendered via `createPortal(..., document.body)` with pinned toolbar, dedicated scrollable viewport (`flex-1 min-h-0 overflow-auto`), zoom controls (`-` / `100%` / `+` / Reset, `60%–200%`), and `Esc` close.

---

## 2. Current Field Split (Editable vs Hardcoded)

### Currently Editable in `/admin` (Supabase `projects` table — 11 fields)
- `id`, `title`, `category`, `description`, `live`, `github`, `imageSrc`, `screenshots`, `skills`, `highlights`, `order`

### Currently Hardcoded in Frontend Code (Needs Admin Panel Support)

**A. Case-Study Fields (`src/data/verified-projects.ts` & `src/components/v2/types.ts`)**
- `role` — sidebar Role text
- `timeline` — date badge (e.g. `Sep 2026 – Present`)
- `specs` (currently `VERIFIED_PROJECT_SPECS`) — Specs lens 3 short chips
- `problemStatement` — `01 · Problem Statement`
- `architectureSummary` — `02 · Architecture & System Design` text
- `architectureLayers` — inline Architecture Diagram boxes/layers
- `techStackGroups` — `03 · Technology Stack` grouped cards
- `individualContribution` — `04 · Individual Contribution` bullet list
- `challengesAndSolutions` — `05 · Engineering Challenges & Solutions` cards
- `results` — `06 · Results & Performance` metric cards
- `showSpectraMetricAudit` — `134 vs 46 Tools` table toggle
- `isPublicRepo` — explicit `Public` / `Private` toggle from Admin Panel

**B. Profile / About / Home Data (`src/data/profile.ts`)** *(optional future phase)*
- Professional Employment (Jupsoft, Taliyo, V5 IT Solution)
- Freelance Experience (2023 – May 2025)
- Self-Taught Learning track
- Education (B.Com Hons Expected 2028, Class XII 2023) & Certifications (4 items)
- Best GitHub Repositories list (`FEATURED_REPOS` — 5 repos)
- SpectraBrowser release history table (`SPECTRA_TOOL_AUDIT`)
- Hero stat counters (`src/components/v2/hero.tsx`)

---

## 3. Implementation Plan: Move All Case-Study Fields into Admin Panel

### Step 1 — Safe Supabase Schema Migration (Zero Data Loss)
Do **not** drop the existing `projects` table. Create and run `supabase/migrations/add-case-study-fields.sql` in Supabase SQL Editor:

```sql
alter table projects
  add column if not exists role text,
  add column if not exists timeline text,
  add column if not exists specs jsonb default '[]'::jsonb,
  add column if not exists "problemStatement" text,
  add column if not exists "architectureSummary" text,
  add column if not exists "architectureLayers" jsonb default '[]'::jsonb,
  add column if not exists "techStackGroups" jsonb default '[]'::jsonb,
  add column if not exists "individualContribution" jsonb default '[]'::jsonb,
  add column if not exists "challengesAndSolutions" jsonb default '[]'::jsonb,
  add column if not exists results jsonb default '[]'::jsonb,
  add column if not exists "showSpectraMetricAudit" boolean default false,
  add column if not exists "isPublicRepo" boolean default false;
```

Also update `setup-supabase.sql` with these columns for fresh setups.

### Step 2 — One-Time Backfill Script
Create `scripts/backfill-case-studies.mjs`:
- Reads current values from `src/data/verified-projects.ts`
- Updates **only the new case-study columns** where currently null/empty
- Never overwrites existing Admin Panel fields (`imageSrc`, `title`, `description`, `screenshots`, `skills`, `highlights`, `order`, `live`, `github`)
- Sets `isPublicRepo = true` only for the 5 confirmed public repositories

### Step 3 — API Route Update (`src/app/api/projects/route.ts`)
- Accept, trim, and validate all 12 new fields in `POST /api/projects`
  - Strings: `role`, `timeline`, `problemStatement`, `architectureSummary`
  - Arrays: `specs`, `individualContribution`, `architectureLayers`, `techStackGroups`, `challengesAndSolutions`, `results`
  - Booleans: `showSpectraMetricAudit`, `isPublicRepo`
- `GET /api/projects` already runs `select("*")` so new columns are returned automatically
- Existing `revalidateTag("projects")` and `revalidatePath(...)` already refresh live pages immediately on save/delete

### Step 4 — Tabbed Admin Panel UI
Keep `src/app/(admin)/admin/page.tsx` clean by extracting a new component: **`src/components/admin/case-study-editor.tsx`**.

Split the project form into **3 tabs**:
1. **Basic & Media** *(existing fields)*
   - Slug, Title, Category, Order, Description
   - Live URL, GitHub URL + **`Public Repo` toggle** (`isPublicRepo`)
   - Cover Image (`imageSrc`), Screenshots Gallery, `TechStackSelector` (`skills`), `highlights`
2. **Case Study Copy** *(text & simple lists)*
   - `Role` input
   - `Timeline` input (e.g. `Sep 2026 – Present`)
   - `Specs Lens Chips` (up to 3 short chips: add/remove)
   - `01 · Problem Statement` textarea
   - `02 · Architecture Summary` textarea
   - `04 · Individual Contribution` dynamic bullet list
   - `Show 134 vs 46 Release Table` toggle (`showSpectraMetricAudit`)
3. **Structured Builders** *(visual editors — no raw JSON)*
   - **Architecture Diagram Layers** (`label`, `accent`: `indigo / emerald / amber / zinc`, box `items`, reorder up/down)
   - **03 · Tech Stack Groups** (`group` name + `items` list)
   - **05 · Challenges & Solutions** (`challenge` + `solution` cards)
   - **06 · Results & Performance** (`value`, `label`, `detail` cards)

Add a quick **Preview Case Study** button linking to `/projects/<id>`.

### Step 5 — Switch Frontend to Pure Supabase Source of Truth
- `src/lib/public-projects.ts`: include all 12 new columns in `select(...)`; use Supabase directly when connected, falling back to `verified-projects.ts` only if `.env` is missing or DB is empty.
- `src/components/v2/work-showcase.tsx`: read Specs chips from `project.specs` first, falling back to `VERIFIED_PROJECT_SPECS[project.id]`.
- `src/app/(portfolio)/projects/[slug]/page.tsx`: drive `Public` / `Private` badge and GitHub button directly from `project.isPublicRepo && project.github`; auto-hide any empty case-study section.

### Verification Checklist (Once Implemented)
1. Run `supabase/migrations/add-case-study-fields.sql` in Supabase SQL Editor
2. Run backfill script and confirm existing cover images/titles/order stayed intact
3. Test edit → save → refresh on `/admin` and verify live reflection on `/projects/<id>`
4. Run `npx tsc --noEmit` and `npm run build`
5. Test desktop & mobile layouts on `/`, `/projects`, `/projects/<slug>`, `/admin`

---

## 4. Other Optional Follow-Ups (From Home)
- Paste/push `docs/GITHUB_PROFILE_README.md` into `https://github.com/virajverse/VirajVerse` profile README.
- Confirm whether `jupsoft-centralized-blog-platform`, `Taliyo-Technologies-Admin-panel`, and `GraphicDeisgnerHolidayAGent` should also be switched from Public → Private in GitHub.com repo settings (they still showed `private=False` on GitHub API during the session).
- Optionally regenerate the 1-page visual `public/resume/Viraj_Srivastav_Resume.pdf` (Fancy Resume) if any dates/counts need updating there too.
