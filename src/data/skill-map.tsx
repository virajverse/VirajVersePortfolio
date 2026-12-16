import React, { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiAmazonaws,
  SiBootstrap,
  SiCplusplus,
  SiCss3,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiNetlify,
  SiNginx,
  SiNvidia,
  SiOpencv,
  SiPlaywright,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiRazorpay,
  SiRedis,
  SiSanity,
  SiShadcnui,
  SiSocketdotio,
  SiSqlite,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVuedotjs,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";
import AceTernityLogo from "@/components/logos/aceternity";

export type SkillChip = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

export const SKILL_MAP: Record<string, SkillChip> = {
  next:         { title: "Next.js",       bg: "black", fg: "white", icon: <RiNextjsFill /> },
  node:         { title: "Node.js",       bg: "black", fg: "white", icon: <RiNodejsFill /> },
  nodejs:       { title: "Node.js",       bg: "black", fg: "white", icon: <RiNodejsFill /> },
  react:        { title: "React",         bg: "black", fg: "white", icon: <RiReactjsFill /> },
  ts:           { title: "TypeScript",    bg: "black", fg: "white", icon: <SiTypescript /> },
  js:           { title: "JavaScript",    bg: "black", fg: "white", icon: <SiJavascript /> },
  python:       { title: "Python",        bg: "black", fg: "white", icon: <SiPython /> },
  fastapi:      { title: "FastAPI",       bg: "black", fg: "white", icon: <SiFastapi /> },
  tailwind:     { title: "Tailwind CSS",  bg: "black", fg: "white", icon: <SiTailwindcss /> },
  supabase:     { title: "Supabase",      bg: "black", fg: "white", icon: <SiSupabase /> },
  postgres:     { title: "PostgreSQL",    bg: "black", fg: "white", icon: <SiPostgresql /> },
  sqlite:       { title: "SQLite WAL",    bg: "black", fg: "white", icon: <SiSqlite /> },
  mongo:        { title: "MongoDB",       bg: "black", fg: "white", icon: <SiMongodb /> },
  express:      { title: "Express.js",    bg: "black", fg: "white", icon: <SiExpress /> },
  redis:        { title: "Redis",         bg: "black", fg: "white", icon: <SiRedis /> },
  docker:       { title: "Docker",        bg: "black", fg: "white", icon: <SiDocker /> },
  aws:          { title: "AWS",           bg: "black", fg: "white", icon: <SiAmazonaws /> },
  nginx:        { title: "Nginx",         bg: "black", fg: "white", icon: <SiNginx /> },
  vercel:       { title: "Vercel",        bg: "black", fg: "white", icon: <SiVercel /> },
  linux:        { title: "Linux VPS",     bg: "black", fg: "white", icon: <SiLinux /> },
  playwright:   { title: "Playwright",    bg: "black", fg: "white", icon: <SiPlaywright /> },
  nvidia:       { title: "NVIDIA NIM",    bg: "black", fg: "white", icon: <SiNvidia /> },
  gemini:       { title: "Gemini AI",     bg: "black", fg: "white", icon: <SiGooglegemini /> },
  three:        { title: "Three.js",      bg: "black", fg: "white", icon: <SiThreedotjs /> },
  spline:       { title: "Spline / 3D",   bg: "black", fg: "white", icon: <SiThreedotjs /> },
  cpp:          { title: "C++",           bg: "black", fg: "white", icon: <SiCplusplus /> },
  opencv:       { title: "OpenCV",        bg: "black", fg: "white", icon: <SiOpencv /> },
  razorpay:     { title: "Razorpay",      bg: "black", fg: "white", icon: <SiRazorpay /> },
  prisma:       { title: "Prisma",        bg: "black", fg: "white", icon: <SiPrisma /> },
  firebase:     { title: "Firebase",      bg: "black", fg: "white", icon: <SiFirebase /> },
  vite:         { title: "Vite",          bg: "black", fg: "white", icon: <SiVite /> },
  vue:          { title: "Vue.js",        bg: "black", fg: "white", icon: <SiVuedotjs /> },
  framerMotion: { title: "Framer Motion", bg: "black", fg: "white", icon: <TbBrandFramerMotion /> },
  shadcn:       { title: "ShadCN UI",     bg: "black", fg: "white", icon: <SiShadcnui /> },
  netlify:      { title: "Netlify",       bg: "black", fg: "white", icon: <SiNetlify /> },
  html:         { title: "HTML5",         bg: "black", fg: "white", icon: <SiHtml5 /> },
  css:          { title: "CSS3",          bg: "black", fg: "white", icon: <SiCss3 /> },
  bootstrap:    { title: "Bootstrap",     bg: "black", fg: "white", icon: <SiBootstrap /> },
  sanity:       { title: "Sanity",        bg: "black", fg: "white", icon: <SiSanity /> },
  socketio:     { title: "Socket.io",     bg: "black", fg: "white", icon: <SiSocketdotio /> },
  openai: {
    title: "OpenAI",
    bg: "black",
    fg: "white",
    icon: <img src="/assets/icons/openai-svgrepo-com_white.svg" alt="OpenAI" className="w-4 h-4" />,
  },
  aceternity: { title: "Aceternity", bg: "black", fg: "white", icon: <AceTernityLogo /> },
};

export const SKILL_OPTIONS = [
  "python", "fastapi", "ts", "js", "next", "react", "vite", "tailwind",
  "supabase", "postgres", "sqlite", "mongo", "redis", "express", "node",
  "prisma", "docker", "aws", "nginx", "vercel", "linux", "playwright",
  "nvidia", "gemini", "openai", "three", "cpp", "opencv", "razorpay",
  "framerMotion", "shadcn", "firebase", "vue", "html", "css",
];

export function resolveSkills(skills: string[]): SkillChip[] {
  return (skills ?? []).map((key) => {
    const k = key.trim();
    return SKILL_MAP[k] ?? { title: k, bg: "black", fg: "white", icon: null };
  });
}
