import React, { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiAmazonaws,
  SiAmazoncloudwatch,
  SiAmazondynamodb,
  SiAmazons3,
  SiAngular,
  SiAnsible,
  SiAnthropic,
  SiApachecassandra,
  SiApachekafka,
  SiAstro,
  SiBootstrap,
  SiBun,
  SiClickhouse,
  SiCloudflare,
  SiCloudflareworkers,
  SiCplusplus,
  SiCsharp,
  SiCss3,
  SiCypress,
  SiDart,
  SiDjango,
  SiDocker,
  SiDotnet,
  SiElasticsearch,
  SiElectron,
  SiExpo,
  SiExpress,
  SiFastapi,
  SiFastify,
  SiFirebase,
  SiFlask,
  SiFlutter,
  SiGin,
  SiGit,
  SiGithubactions,
  SiGitlab,
  SiGo,
  SiGooglecloud,
  SiGooglegemini,
  SiGrafana,
  SiHelm,
  SiHono,
  SiHtml5,
  SiJavascript,
  SiJenkins,
  SiJest,
  SiJunit5,
  SiKeras,
  SiKotlin,
  SiKubernetes,
  SiLaravel,
  SiLinux,
  SiMariadb,
  SiMicrosoftazure,
  SiMinio,
  SiMlflow,
  SiMongodb,
  SiMysql,
  SiNeo4J,
  SiNestjs,
  SiNetlify,
  SiNginx,
  SiNvidia,
  SiNuxtdotjs,
  SiOnnx,
  SiOpenapiinitiative,
  SiOpencv,
  SiOpenjdk,
  SiPerplexity,
  SiPhp,
  SiPlaywright,
  SiPm2,
  SiPnpm,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPrometheus,
  SiPytest,
  SiPython,
  SiPytorch,
  SiRabbitmq,
  SiRazorpay,
  SiRedis,
  SiRemix,
  SiResend,
  SiRuby,
  SiRust,
  SiSanity,
  SiScikitlearn,
  SiSelenium,
  SiSentry,
  SiShadcnui,
  SiSocketdotio,
  SiSpringboot,
  SiSqlite,
  SiStorybook,
  SiSupabase,
  SiSvelte,
  SiSwagger,
  SiSwift,
  SiTailwindcss,
  SiTauri,
  SiTensorflow,
  SiTerraform,
  SiThreedotjs,
  SiTurso,
  SiTypescript,
  SiUpstash,
  SiVercel,
  SiVite,
  SiVitest,
  SiVuedotjs,
  SiX,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";
import {
  Bot,
  Brain,
  Cable,
  Cpu,
  Database,
  Flame,
  GitBranch,
  HardDrive,
  Layers,
  Link2,
  Mail,
  Network,
  Plug,
  Radio,
  ScanEye,
  Server,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import AceTernityLogo from "@/components/logos/aceternity";

export type SkillChip = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

export type SkillCategory = {
  id: string;
  label: string;
  skills: string[];
};

const ICON_CLS = "w-4 h-4";

const RAW_SKILL_MAP: Record<string, SkillChip> = {
  // ── 1. Programming Languages ────────────────────────────────
  python:  { title: "Python",     bg: "black", fg: "white", icon: <SiPython /> },
  ts:      { title: "TypeScript", bg: "black", fg: "white", icon: <SiTypescript /> },
  js:      { title: "JavaScript", bg: "black", fg: "white", icon: <SiJavascript /> },
  rust:    { title: "Rust",       bg: "black", fg: "white", icon: <SiRust /> },
  go:      { title: "Go",         bg: "black", fg: "white", icon: <SiGo /> },
  java:    { title: "Java",       bg: "black", fg: "white", icon: <SiOpenjdk /> },
  php:     { title: "PHP",        bg: "black", fg: "white", icon: <SiPhp /> },
  csharp:  { title: "C#",         bg: "black", fg: "white", icon: <SiCsharp /> },
  kotlin:  { title: "Kotlin",     bg: "black", fg: "white", icon: <SiKotlin /> },
  swift:   { title: "Swift",      bg: "black", fg: "white", icon: <SiSwift /> },
  dart:    { title: "Dart",       bg: "black", fg: "white", icon: <SiDart /> },
  ruby:    { title: "Ruby",       bg: "black", fg: "white", icon: <SiRuby /> },
  cpp:     { title: "C++",        bg: "black", fg: "white", icon: <SiCplusplus /> },
  html:    { title: "HTML5",      bg: "black", fg: "white", icon: <SiHtml5 /> },
  css:     { title: "CSS3",       bg: "black", fg: "white", icon: <SiCss3 /> },

  // ── 2. Frontend & Mobile ────────────────────────────────────
  react:        { title: "React",         bg: "black", fg: "white", icon: <RiReactjsFill /> },
  next:         { title: "Next.js",       bg: "black", fg: "white", icon: <RiNextjsFill /> },
  vue:          { title: "Vue.js",        bg: "black", fg: "white", icon: <SiVuedotjs /> },
  angular:      { title: "Angular",       bg: "black", fg: "white", icon: <SiAngular /> },
  svelte:       { title: "Svelte",        bg: "black", fg: "white", icon: <SiSvelte /> },
  sveltekit:    { title: "SvelteKit",     bg: "black", fg: "white", icon: <SiSvelte /> },
  astro:        { title: "Astro",         bg: "black", fg: "white", icon: <SiAstro /> },
  nuxt:         { title: "Nuxt",          bg: "black", fg: "white", icon: <SiNuxtdotjs /> },
  remix:        { title: "Remix",         bg: "black", fg: "white", icon: <SiRemix /> },
  vite:         { title: "Vite",          bg: "black", fg: "white", icon: <SiVite /> },
  tailwind:     { title: "Tailwind CSS",  bg: "black", fg: "white", icon: <SiTailwindcss /> },
  shadcn:       { title: "shadcn/ui",     bg: "black", fg: "white", icon: <SiShadcnui /> },
  framerMotion: { title: "Framer Motion", bg: "black", fg: "white", icon: <TbBrandFramerMotion /> },
  three:        { title: "Three.js",      bg: "black", fg: "white", icon: <SiThreedotjs /> },
  bootstrap:    { title: "Bootstrap",     bg: "black", fg: "white", icon: <SiBootstrap /> },
  aceternity:   { title: "Aceternity",    bg: "black", fg: "white", icon: <AceTernityLogo /> },
  expo:         { title: "Expo",          bg: "black", fg: "white", icon: <SiExpo /> },
  reactNative:  { title: "React Native",  bg: "black", fg: "white", icon: <RiReactjsFill /> },
  flutter:      { title: "Flutter",       bg: "black", fg: "white", icon: <SiFlutter /> },
  electron:     { title: "Electron",      bg: "black", fg: "white", icon: <SiElectron /> },
  tauri:        { title: "Tauri",         bg: "black", fg: "white", icon: <SiTauri /> },

  // ── 3. Backend & Frameworks ─────────────────────────────────
  fastapi:    { title: "FastAPI",     bg: "black", fg: "white", icon: <SiFastapi /> },
  django:     { title: "Django",      bg: "black", fg: "white", icon: <SiDjango /> },
  flask:      { title: "Flask",       bg: "black", fg: "white", icon: <SiFlask /> },
  node:       { title: "Node.js",     bg: "black", fg: "white", icon: <RiNodejsFill /> },
  nodejs:     { title: "Node.js",     bg: "black", fg: "white", icon: <RiNodejsFill /> },
  express:    { title: "Express.js",  bg: "black", fg: "white", icon: <SiExpress /> },
  nestjs:     { title: "NestJS",      bg: "black", fg: "white", icon: <SiNestjs /> },
  fastify:    { title: "Fastify",     bg: "black", fg: "white", icon: <SiFastify /> },
  hono:       { title: "Hono",        bg: "black", fg: "white", icon: <SiHono /> },
  bun:        { title: "Bun",         bg: "black", fg: "white", icon: <SiBun /> },
  springBoot: { title: "Spring Boot", bg: "black", fg: "white", icon: <SiSpringboot /> },
  laravel:    { title: "Laravel",     bg: "black", fg: "white", icon: <SiLaravel /> },
  dotnet:     { title: ".NET",        bg: "black", fg: "white", icon: <SiDotnet /> },
  gin:        { title: "Gin",         bg: "black", fg: "white", icon: <SiGin /> },
  actixWeb:   { title: "Actix Web",   bg: "black", fg: "white", icon: <SiRust /> },
  axum:       { title: "Axum",        bg: "black", fg: "white", icon: <SiRust /> },
  prisma:     { title: "Prisma",      bg: "black", fg: "white", icon: <SiPrisma /> },
  sqlalchemy: { title: "SQLAlchemy",  bg: "black", fg: "white", icon: <Database className={ICON_CLS} /> },
  socketio:   { title: "Socket.io",   bg: "black", fg: "white", icon: <SiSocketdotio /> },
  sanity:     { title: "Sanity",      bg: "black", fg: "white", icon: <SiSanity /> },

  // ── 4. AI, ML & Agent Frameworks ────────────────────────────
  langchain:    { title: "LangChain",    bg: "black", fg: "white", icon: <Link2 className={ICON_CLS} /> },
  langgraph:    { title: "LangGraph",    bg: "black", fg: "white", icon: <Workflow className={ICON_CLS} /> },
  llamaindex:   { title: "LlamaIndex",   bg: "black", fg: "white", icon: <Layers className={ICON_CLS} /> },
  crewai:       { title: "CrewAI",       bg: "black", fg: "white", icon: <Bot className={ICON_CLS} /> },
  autogen:      { title: "AutoGen",      bg: "black", fg: "white", icon: <GitBranch className={ICON_CLS} /> },
  huggingface:  { title: "Hugging Face", bg: "black", fg: "white", icon: <Sparkles className={ICON_CLS} /> },
  transformers: { title: "Transformers", bg: "black", fg: "white", icon: <Brain className={ICON_CLS} /> },
  pytorch:      { title: "PyTorch",      bg: "black", fg: "white", icon: <SiPytorch /> },
  tensorflow:   { title: "TensorFlow",   bg: "black", fg: "white", icon: <SiTensorflow /> },
  keras:        { title: "Keras",        bg: "black", fg: "white", icon: <SiKeras /> },
  scikitLearn:  { title: "Scikit-learn", bg: "black", fg: "white", icon: <SiScikitlearn /> },
  ollama:       { title: "Ollama",       bg: "black", fg: "white", icon: <Cpu className={ICON_CLS} /> },
  onnx:         { title: "ONNX",         bg: "black", fg: "white", icon: <SiOnnx /> },
  mlflow:       { title: "MLflow",       bg: "black", fg: "white", icon: <SiMlflow /> },
  mcp:          { title: "MCP",          bg: "black", fg: "white", icon: <Plug className={ICON_CLS} /> },
  litellm:      { title: "LiteLLM",      bg: "black", fg: "white", icon: <Zap className={ICON_CLS} /> },
  opencv:       { title: "OpenCV",       bg: "black", fg: "white", icon: <SiOpencv /> },
  mediapipe:    { title: "MediaPipe",    bg: "black", fg: "white", icon: <ScanEye className={ICON_CLS} /> },

  // ── 5. AI Providers & Models ────────────────────────────────
  openai:     {
    title: "OpenAI",
    bg: "black",
    fg: "white",
    icon: <img src="/assets/icons/openai-svgrepo-com_white.svg" alt="OpenAI" className="w-4 h-4 invert dark:invert-0" />,
  },
  anthropic:  { title: "Anthropic",   bg: "black", fg: "white", icon: <SiAnthropic /> },
  gemini:     { title: "Gemini AI",   bg: "black", fg: "white", icon: <SiGooglegemini /> },
  nvidia:     { title: "NVIDIA NIM",  bg: "black", fg: "white", icon: <SiNvidia /> },
  mistral:    { title: "Mistral",     bg: "black", fg: "white", icon: <Flame className={ICON_CLS} /> },
  groq:       { title: "Groq",        bg: "black", fg: "white", icon: <Zap className={ICON_CLS} /> },
  deepseek:   { title: "DeepSeek",    bg: "black", fg: "white", icon: <Brain className={ICON_CLS} /> },
  qwen:       { title: "Qwen",        bg: "black", fg: "white", icon: <Sparkles className={ICON_CLS} /> },
  cohere:     { title: "Cohere",      bg: "black", fg: "white", icon: <Cpu className={ICON_CLS} /> },
  perplexity: { title: "Perplexity",  bg: "black", fg: "white", icon: <SiPerplexity /> },
  xai:        { title: "xAI",         bg: "black", fg: "white", icon: <SiX /> },
  awsBedrock: { title: "AWS Bedrock", bg: "black", fg: "white", icon: <SiAmazonaws /> },
  azureAi:    { title: "Azure AI",    bg: "black", fg: "white", icon: <SiMicrosoftazure /> },
  vertexAi:   { title: "Vertex AI",   bg: "black", fg: "white", icon: <SiGooglecloud /> },
  openrouter: { title: "OpenRouter",  bg: "black", fg: "white", icon: <Network className={ICON_CLS} /> },

  // ── 6. Databases & Storage ──────────────────────────────────
  postgres:      { title: "PostgreSQL",    bg: "black", fg: "white", icon: <SiPostgresql /> },
  mysql:         { title: "MySQL",         bg: "black", fg: "white", icon: <SiMysql /> },
  mariadb:       { title: "MariaDB",       bg: "black", fg: "white", icon: <SiMariadb /> },
  sqlite:        { title: "SQLite",        bg: "black", fg: "white", icon: <SiSqlite /> },
  mongo:         { title: "MongoDB",       bg: "black", fg: "white", icon: <SiMongodb /> },
  redis:         { title: "Redis",         bg: "black", fg: "white", icon: <SiRedis /> },
  upstash:       { title: "Upstash Redis", bg: "black", fg: "white", icon: <SiUpstash /> },
  supabase:      { title: "Supabase",      bg: "black", fg: "white", icon: <SiSupabase /> },
  firebase:      { title: "Firebase",      bg: "black", fg: "white", icon: <SiFirebase /> },
  turso:         { title: "Turso / libSQL", bg: "black", fg: "white", icon: <SiTurso /> },
  dynamodb:      { title: "DynamoDB",      bg: "black", fg: "white", icon: <SiAmazondynamodb /> },
  elasticsearch: { title: "Elasticsearch", bg: "black", fg: "white", icon: <SiElasticsearch /> },
  cassandra:     { title: "Cassandra",     bg: "black", fg: "white", icon: <SiApachecassandra /> },
  neo4j:         { title: "Neo4j",         bg: "black", fg: "white", icon: <SiNeo4J /> },
  qdrant:        { title: "Qdrant",        bg: "black", fg: "white", icon: <Database className={ICON_CLS} /> },
  pinecone:      { title: "Pinecone",      bg: "black", fg: "white", icon: <Database className={ICON_CLS} /> },
  weaviate:      { title: "Weaviate",      bg: "black", fg: "white", icon: <Database className={ICON_CLS} /> },
  chromadb:      { title: "ChromaDB",      bg: "black", fg: "white", icon: <Database className={ICON_CLS} /> },
  milvus:        { title: "Milvus",        bg: "black", fg: "white", icon: <Database className={ICON_CLS} /> },
  pgvector:      { title: "pgvector",      bg: "black", fg: "white", icon: <SiPostgresql /> },
  clickhouse:    { title: "ClickHouse",    bg: "black", fg: "white", icon: <SiClickhouse /> },
  cloudflareR2:  { title: "Cloudflare R2", bg: "black", fg: "white", icon: <SiCloudflare /> },
  awsS3:         { title: "AWS S3",        bg: "black", fg: "white", icon: <SiAmazons3 /> },
  minio:         { title: "MinIO",         bg: "black", fg: "white", icon: <SiMinio /> },

  // ── 7. Cloud, DevOps & Infrastructure ───────────────────────
  aws:               { title: "AWS",                bg: "black", fg: "white", icon: <SiAmazonaws /> },
  awsSes:            { title: "AWS SES",            bg: "black", fg: "white", icon: <Mail className={ICON_CLS} /> },
  awsCloudwatch:     { title: "AWS CloudWatch",     bg: "black", fg: "white", icon: <SiAmazoncloudwatch /> },
  resend:            { title: "Resend",             bg: "black", fg: "white", icon: <SiResend /> },
  vercel:            { title: "Vercel",             bg: "black", fg: "white", icon: <SiVercel /> },
  netlify:           { title: "Netlify",            bg: "black", fg: "white", icon: <SiNetlify /> },
  cloudflare:        { title: "Cloudflare",         bg: "black", fg: "white", icon: <SiCloudflare /> },
  cloudflareWorkers: { title: "Cloudflare Workers", bg: "black", fg: "white", icon: <SiCloudflareworkers /> },
  docker:            { title: "Docker",             bg: "black", fg: "white", icon: <SiDocker /> },
  kubernetes:        { title: "Kubernetes",         bg: "black", fg: "white", icon: <SiKubernetes /> },
  nginx:             { title: "Nginx",              bg: "black", fg: "white", icon: <SiNginx /> },
  pm2:               { title: "PM2",                bg: "black", fg: "white", icon: <SiPm2 /> },
  linux:             { title: "Linux VPS",          bg: "black", fg: "white", icon: <SiLinux /> },
  githubActions:     { title: "GitHub Actions",     bg: "black", fg: "white", icon: <SiGithubactions /> },
  gitlabCi:          { title: "GitLab CI/CD",       bg: "black", fg: "white", icon: <SiGitlab /> },
  terraform:         { title: "Terraform",          bg: "black", fg: "white", icon: <SiTerraform /> },
  ansible:           { title: "Ansible",            bg: "black", fg: "white", icon: <SiAnsible /> },
  jenkins:           { title: "Jenkins",            bg: "black", fg: "white", icon: <SiJenkins /> },
  helm:              { title: "Helm",               bg: "black", fg: "white", icon: <SiHelm /> },
  prometheus:        { title: "Prometheus",         bg: "black", fg: "white", icon: <SiPrometheus /> },
  grafana:           { title: "Grafana",            bg: "black", fg: "white", icon: <SiGrafana /> },
  sentry:            { title: "Sentry",             bg: "black", fg: "white", icon: <SiSentry /> },
  kafka:             { title: "Apache Kafka",       bg: "black", fg: "white", icon: <SiApachekafka /> },
  rabbitmq:          { title: "RabbitMQ",           bg: "black", fg: "white", icon: <SiRabbitmq /> },
  websocket:         { title: "WebSocket",          bg: "black", fg: "white", icon: <Radio className={ICON_CLS} /> },
  grpc:              { title: "gRPC",               bg: "black", fg: "white", icon: <Cable className={ICON_CLS} /> },
  razorpay:          { title: "Razorpay",           bg: "black", fg: "white", icon: <SiRazorpay /> },

  // ── 8. Testing & Developer Tools ────────────────────────────
  playwright:     { title: "Playwright",        bg: "black", fg: "white", icon: <SiPlaywright /> },
  playwrightTest: { title: "Playwright Test",   bg: "black", fg: "white", icon: <SiPlaywright /> },
  pytest:         { title: "Pytest",            bg: "black", fg: "white", icon: <SiPytest /> },
  jest:           { title: "Jest",              bg: "black", fg: "white", icon: <SiJest /> },
  vitest:         { title: "Vitest",            bg: "black", fg: "white", icon: <SiVitest /> },
  cypress:        { title: "Cypress",           bg: "black", fg: "white", icon: <SiCypress /> },
  selenium:       { title: "Selenium",          bg: "black", fg: "white", icon: <SiSelenium /> },
  junit:          { title: "JUnit",             bg: "black", fg: "white", icon: <SiJunit5 /> },
  postman:        { title: "Postman",           bg: "black", fg: "white", icon: <SiPostman /> },
  swagger:        { title: "Swagger / OpenAPI", bg: "black", fg: "white", icon: <SiSwagger /> },
  openapi:        { title: "OpenAPI",           bg: "black", fg: "white", icon: <SiOpenapiinitiative /> },
  git:            { title: "Git",               bg: "black", fg: "white", icon: <SiGit /> },
  storybook:      { title: "Storybook",         bg: "black", fg: "white", icon: <SiStorybook /> },
  pnpm:           { title: "pnpm",              bg: "black", fg: "white", icon: <SiPnpm /> },
  spline:         { title: "Spline / 3D",       bg: "black", fg: "white", icon: <SiThreedotjs /> },
  hardDrive:      { title: "Local Storage",     bg: "black", fg: "white", icon: <HardDrive className={ICON_CLS} /> },
  server:         { title: "Self-Hosted",       bg: "black", fg: "white", icon: <Server className={ICON_CLS} /> },
};

function markDecorativeIcon(icon: ReactNode): ReactNode {
  if (!React.isValidElement(icon)) return icon;
  if (icon.type === "img") {
    return React.cloneElement(
      icon as React.ReactElement<React.ImgHTMLAttributes<HTMLImageElement>>,
      { alt: "", "aria-hidden": true }
    );
  }
  return React.cloneElement(
    icon as React.ReactElement<React.SVGAttributes<SVGElement>>,
    { role: undefined, "aria-hidden": true }
  );
}

export const SKILL_MAP: Record<string, SkillChip> = Object.fromEntries(
  Object.entries(RAW_SKILL_MAP).map(([key, chip]) => [
    key,
    { ...chip, icon: markDecorativeIcon(chip.icon) },
  ])
);

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    skills: [
      "python", "ts", "js", "rust", "go", "java", "php", "csharp",
      "kotlin", "swift", "dart", "ruby", "cpp", "html", "css",
    ],
  },
  {
    id: "frontend",
    label: "Frontend & Mobile",
    skills: [
      "react", "next", "vue", "angular", "svelte", "sveltekit", "astro",
      "nuxt", "remix", "vite", "tailwind", "shadcn", "framerMotion",
      "three", "bootstrap", "expo", "reactNative", "flutter", "electron", "tauri",
    ],
  },
  {
    id: "backend",
    label: "Backend & Frameworks",
    skills: [
      "fastapi", "django", "flask", "node", "express", "nestjs", "fastify",
      "hono", "bun", "springBoot", "laravel", "dotnet", "gin", "actixWeb",
      "axum", "prisma", "sqlalchemy", "socketio",
    ],
  },
  {
    id: "ai-agents",
    label: "AI, ML & Agent Frameworks",
    skills: [
      "langchain", "langgraph", "llamaindex", "crewai", "autogen",
      "huggingface", "transformers", "pytorch", "tensorflow", "keras",
      "scikitLearn", "ollama", "onnx", "mlflow", "mcp", "litellm",
      "opencv", "mediapipe",
    ],
  },
  {
    id: "ai-providers",
    label: "AI Providers & Models",
    skills: [
      "openai", "anthropic", "gemini", "nvidia", "mistral", "groq",
      "deepseek", "qwen", "cohere", "perplexity", "xai", "awsBedrock",
      "azureAi", "vertexAi", "openrouter",
    ],
  },
  {
    id: "databases",
    label: "Databases & Storage",
    skills: [
      "postgres", "mysql", "mariadb", "sqlite", "mongo", "redis", "upstash",
      "supabase", "firebase", "turso", "dynamodb", "elasticsearch",
      "cassandra", "neo4j", "qdrant", "pinecone", "weaviate", "chromadb",
      "milvus", "pgvector", "clickhouse", "cloudflareR2", "awsS3", "minio",
    ],
  },
  {
    id: "cloud-devops",
    label: "Cloud, DevOps & Infrastructure",
    skills: [
      "aws", "awsSes", "awsCloudwatch", "resend", "vercel", "netlify",
      "cloudflare", "cloudflareWorkers", "docker", "kubernetes", "nginx",
      "pm2", "linux", "githubActions", "gitlabCi", "terraform", "ansible",
      "jenkins", "helm", "prometheus", "grafana", "sentry", "kafka",
      "rabbitmq", "websocket", "grpc", "razorpay",
    ],
  },
  {
    id: "testing",
    label: "Testing & Developer Tools",
    skills: [
      "playwright", "playwrightTest", "pytest", "jest", "vitest", "cypress",
      "selenium", "junit", "postman", "swagger", "git", "storybook", "pnpm",
    ],
  },
];

// Deduplicated flat list for backwards compatibility
export const SKILL_OPTIONS: string[] = Array.from(
  new Set(SKILL_CATEGORIES.flatMap((cat) => cat.skills))
);

export function getSkillLabel(key: string): string {
  const k = key.trim();
  return SKILL_MAP[k]?.title ?? k;
}

export function resolveSkills(skills: string[]): SkillChip[] {
  return (skills ?? []).map((key) => {
    const k = key.trim();
    return SKILL_MAP[k] ?? { title: k, bg: "black", fg: "white", icon: null };
  });
}
