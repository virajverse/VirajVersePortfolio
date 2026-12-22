const config = {
  title: "VirajVerse Portfolio",
  description: {
    long: "Portfolio of Viraj Srivastav — Full Stack Developer at Jupsoft Systems (Full-time) and Lead Full-Stack Developer at Taliyo Technologies (Part-time). Building multi-tenant SaaS platforms, Model Context Protocol (MCP) agent runtimes, multi-provider LLM routing, and production web applications with Next.js, React, TypeScript, Python, FastAPI, NestJS, PostgreSQL, Redis, and AWS.",
    short:
      "Full-Stack & AI Systems Engineer building multi-tenant SaaS platforms, MCP agent runtimes, LLM pipelines, and production web systems.",
  },
  keywords: [
    "Viraj Srivastav",
    "virajsrivastav",
    "virajverse",
    "Viraj Srivastav portfolio",
    "AI Systems Engineer",
    "Full Stack Developer",
    "Jupsoft Systems",
    "Taliyo Technologies",
    "MCP",
    "FastMCP",
    "SpectraBrowser",
    "Infinity Scraper",
    "RAG",
    "LLM Routing",
    "SaaS Architecture",
    "Next.js",
    "React",
    "TypeScript",
    "NestJS",
    "FastAPI",
    "PostgreSQL RLS",
    "Supabase",
    "Redis",
    "Delhi developer",
  ],
  author: "Viraj Srivastav",
  email: "virajsrivastav016@gmail.com",
  resume: "/resume",
  resumeFiles: {
    ats: {
      label: "ATS-Friendly CV",
      filename: "Viraj_Srivastav_ATS_CV.pdf",
      url: "/resume/Viraj_Srivastav_ATS_CV.pdf",
      preview: "/resume/ats-cv-preview.webp",
      pages: "2 pages",
      size: "103 KB",
      bestFor:
        "Synchronized single-column selectable text PDF for Workday, Greenhouse, Lever, LinkedIn, and automated parsers.",
    },
    fancy: {
      label: "Designed Resume",
      filename: "Viraj_Srivastav_Resume.pdf",
      url: "/resume/Viraj_Srivastav_Resume.pdf",
      preview: "/resume/fancy-resume-preview.webp",
      pages: "1 page",
      size: "818 KB",
      bestFor:
        "Visual two-column summary sheet for direct emails, LinkedIn DMs, and quick hiring-manager scans.",
    },
  },
  site: "https://virajverseportfolio.vercel.app",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "https://x.com/fearless_devx",
    linkedin: "https://linkedin.com/in/viraj-srivastav",
    instagram: "https://instagram.com/fearless.devx",
    github: "https://github.com/virajverse",
  },
};
export { config };
