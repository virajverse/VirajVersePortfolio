import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import projectsData from "./projects.json";
import { resolveSkills, SkillChip } from "./skill-map";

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
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const ProjectsLinks = ({ live, repo }: { live: string; repo?: string }) => (
  <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
    <Link className="font-mono underline flex gap-2" rel="noopener" target="_new" href={live}>
      <Button variant={"default"} size={"sm"}>
        Visit Website
        <ArrowUpRight className="ml-3 w-5 h-5" />
      </Button>
    </Link>
    {repo && (
      <Link className="font-mono underline flex gap-2" rel="noopener" target="_new" href={repo}>
        <Button variant={"default"} size={"sm"}>
          GitHub
          <ArrowUpRight className="ml-3 w-5 h-5" />
        </Button>
      </Link>
    )}
  </div>
);

const projects: Project[] = projectsData.map((p) => ({
  id: p.id,
  order: p.order,
  category: p.category,
  impact: p.impact,
  title: p.title,
  description: p.description,
  src: p.imageSrc,
  screenshots: p.screenshots?.length ? p.screenshots : [p.imageSrc],
  live: p.live,
  github: p.github,
  highlights: p.highlights,
  skills: {
    frontend: resolveSkills(p.skills ?? []),
    backend: [],
  },
  get content() {
    return (
      <div>
        <TypographyP className="font-mono">{p.description}</TypographyP>
        <ProjectsLinks live={p.live} repo={p.github} />
        {(p.highlights ?? []).map((section) => (
          <div key={section.heading}>
            <TypographyH3 className="my-4 mt-8">{section.heading}</TypographyH3>
            <ul className="list-disc ml-6 mb-4 space-y-1">
              {section.points.map((pt) => (
                <li key={pt} className="font-mono text-sm">
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  },
}));

export default projects;
