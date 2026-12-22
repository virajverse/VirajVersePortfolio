import fs from "fs";
import path from "path";
import vm from "vm";
import { createRequire } from "module";
import { createClient } from "@supabase/supabase-js";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const ROOT = process.cwd();
const VERIFIED_PROJECTS_PATH = path.join(ROOT, "src", "data", "verified-projects.ts");
const TYPES_PATH = path.join(ROOT, "src", "components", "v2", "types.ts");

function loadTsExports(filePath) {
  const source = fs.readFileSync(filePath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
    fileName: filePath,
  });
  const mod = { exports: {} };
  const fn = vm.runInThisContext(
    `(function(exports, require, module, __filename, __dirname) { ${outputText}\n})`,
    { filename: filePath }
  );
  fn(mod.exports, require, mod, filePath, path.dirname(filePath));
  return mod.exports;
}

const PUBLIC_REPO_SLUGS = new Set([
  "spectra-browser-infinity-scraper",
  "infinity-scraper",
  "verse-steering-wheel-cv",
  "taliyo-neural-3d-ui",
]);

function isEmptyText(val) {
  return val === null || val === undefined || (typeof val === "string" && val.trim() === "");
}

function isEmptyArray(val) {
  return val === null || val === undefined || (Array.isArray(val) && val.length === 0);
}

async function main() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.");
    process.exit(1);
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { VERIFIED_PROJECTS } = loadTsExports(VERIFIED_PROJECTS_PATH);
  const { VERIFIED_PROJECT_SPECS } = loadTsExports(TYPES_PATH);

  const { data: rows, error } = await supabase
    .from("projects")
    .select("*")
    .order("order", { ascending: true });

  if (error) {
    console.error("Failed to fetch projects:", error.message);
    process.exit(1);
  }

  console.log(`Found ${rows.length} existing row(s) in Supabase projects table.`);

  let updatedCount = 0;
  for (const row of rows) {
    const verified = VERIFIED_PROJECTS.find((p) => p.id === row.id);
    const specsFallback = VERIFIED_PROJECT_SPECS[row.id] ?? [];

    if (!verified && specsFallback.length === 0) {
      console.log(`- SKIP ${row.id} (no matching entry in verified-projects.ts)`);
      continue;
    }

    const patch = {};

    if (isEmptyText(row.role) && verified?.role) {
      patch.role = verified.role;
    }
    if (isEmptyText(row.timeline) && verified?.timeline) {
      patch.timeline = verified.timeline;
    }
    if (isEmptyArray(row.specs) && specsFallback.length > 0) {
      patch.specs = specsFallback;
    }
    if (isEmptyText(row.problemStatement) && verified?.problemStatement) {
      patch.problemStatement = verified.problemStatement;
    }
    if (isEmptyText(row.architectureSummary) && verified?.architectureSummary) {
      patch.architectureSummary = verified.architectureSummary;
    }
    if (isEmptyArray(row.architectureLayers) && verified?.architectureLayers?.length) {
      patch.architectureLayers = verified.architectureLayers;
    }
    if (isEmptyArray(row.techStackGroups) && verified?.techStackGroups?.length) {
      patch.techStackGroups = verified.techStackGroups;
    }
    if (isEmptyArray(row.individualContribution) && verified?.individualContribution?.length) {
      patch.individualContribution = verified.individualContribution;
    }
    if (isEmptyArray(row.challengesAndSolutions) && verified?.challengesAndSolutions?.length) {
      patch.challengesAndSolutions = verified.challengesAndSolutions;
    }
    if (isEmptyArray(row.results) && verified?.results?.length) {
      patch.results = verified.results;
    }
    if (row.showSpectraMetricAudit !== true && verified?.showSpectraMetricAudit === true) {
      patch.showSpectraMetricAudit = true;
    }
    const shouldBePublic = PUBLIC_REPO_SLUGS.has(row.id);
    if (shouldBePublic && row.isPublicRepo !== true) {
      patch.isPublicRepo = true;
    }

    const keys = Object.keys(patch);
    if (keys.length === 0) {
      console.log(`- OK   ${row.id} (already populated)`);
      continue;
    }

    const { error: updateErr } = await supabase
      .from("projects")
      .update(patch)
      .eq("id", row.id);

    if (updateErr) {
      console.error(`- FAIL ${row.id}:`, updateErr.message);
      process.exit(1);
    }

    updatedCount += 1;
    console.log(`- FILL ${row.id}: [${keys.join(", ")}]`);
  }

  console.log(`Backfill complete. Updated ${updatedCount} row(s). Existing admin fields were untouched.`);
}

main().catch((err) => {
  console.error("Backfill error:", err);
  process.exit(1);
});
