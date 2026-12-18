import { ReactNode } from "react";
import { SkillChip } from "./skill-map";

export type Skill = SkillChip;

export type ProjectHighlight = {
  heading: string;
  points: string[];
};

export type Project = {
  id: string;
  order?: number;
  category: string;
  impact?: string;
  title: string;
  description?: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  highlights?: ProjectHighlight[];
  content: ReactNode;
  github?: string;
  live: string;
};
