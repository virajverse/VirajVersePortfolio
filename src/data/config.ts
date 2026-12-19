const config = {
  title: "VirajVerse Portfolio",
  description: {
    long: "Portfolio of Viraj Srivastav, Lead Full Stack Developer at Taliyo Technologies and AI Systems Engineer. Building production SaaS platforms, multi-provider LLM routing and failover, RAG pipelines, and web applications with React, Next.js, Node.js, Python, FastAPI, NestJS, and Supabase.",
    short:
      "Portfolio of Viraj Srivastav, Lead Full Stack Developer and AI Systems Engineer building production SaaS platforms, APIs, and AI agent tools.",
  },
  keywords: [
    "Viraj Srivastav",
    "virajsrivastav",
    "virajverse",
    "Viraj Srivastav portfolio",
    "AI Systems Engineer",
    "Full Stack Developer",
    "Product Builder",
    "Taliyo Technologies",
    "RAG",
    "LLM",
    "AI Engineer",
    "SaaS",
    "Next.js",
    "React",
    "Supabase",
    "Node.js",
    "web development",
    "AI applications",
    "SaaS platforms",
    "Delhi developer",
  ],
  author: "Viraj Srivastav",
  email: "virajsrivastav016@gmail.com",
  resume: "https://drive.google.com/file/d/12j4AHrb8mpzjUR-Qo075W-Vnt-MoQ2Ed/view?usp=sharing",
  site: "https://virajverseportfolio.vercel.app",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "https://x.com/fearless_devx", // update if different
    linkedin: "https://linkedin.com/in/viraj-srivastav",
    instagram: "https://instagram.com/fearless.devx",
    github: "https://github.com/virajverse",
  },
};
export { config };
