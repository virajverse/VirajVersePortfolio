import { config } from "@/data/config";
import { loadPublicProjects } from "@/lib/public-projects";

export const revalidate = 60;

type SitemapEntry = {
  url: string;
  lastModified: string;
  changeFrequency: string;
  priority: string;
};

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const now = new Date().toISOString();
  const entries: SitemapEntry[] = [
    { url: config.site, lastModified: now, changeFrequency: "weekly", priority: "1.0" },
    { url: `${config.site}/projects`, lastModified: now, changeFrequency: "weekly", priority: "0.9" },
    { url: `${config.site}/resume`, lastModified: now, changeFrequency: "monthly", priority: "0.9" },
    { url: `${config.site}/about`, lastModified: now, changeFrequency: "monthly", priority: "0.8" },
    { url: `${config.site}/contact`, lastModified: now, changeFrequency: "monthly", priority: "0.7" },
  ];

  const projects = await loadPublicProjects();
  for (const project of projects) {
    if (!project?.id) continue;
    entries.push({
      url: `${config.site}/projects/${project.id}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: "0.85",
    });
  }

  const body = entries
    .map(
      (item) => `  <url>
    <loc>${escapeXml(item.url)}</loc>
    <lastmod>${escapeXml(item.lastModified)}</lastmod>
    <changefreq>${item.changeFrequency}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/css" href="/sitemap.css"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
