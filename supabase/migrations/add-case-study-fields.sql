-- Safe non-destructive migration: adds 12 case-study columns to public.projects.
-- Preserves all existing rows and Admin Panel fields (id, title, category, description,
-- live, github, imageSrc, screenshots, skills, highlights, order, createdAt).

alter table public.projects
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
