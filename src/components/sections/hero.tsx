import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { ArrowDownRight, File } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <section id="hero" className={cn("relative w-full h-screen overflow-x-hidden")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-28 sm:pt-0 sm:pb-32 md:p-24 lg:p-40 xl:p-48"
          )}
        >
          {!isLoading && (
            <>
              <div className="">
                <BlurIn delay={0.3}>
                  <p
                    className={cn(
                      "md:self-start mt-4 font-medium text-base text-slate-600 dark:text-zinc-400 ml-1 md:ml-3",
                      "cursor-default sm:text-xl whitespace-nowrap"
                    )}
                  >
                    Hi, I am
                    <br className="md:hidden" />
                  </p>
                </BlurIn>
                <BlurIn delay={0.5}>
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <h1
                        className={cn(
                          "text-5xl text-slate-900 dark:text-white ml-1 text-left break-words leading-[0.95] tracking-tight",
                          "cursor-default font-display sm:text-7xl md:text-8xl lg:text-9xl"
                        )}
                      >
                        {config.author.split(" ")[0]}
                        <br className="md:block hidden" />{" "}
                        {config.author.split(" ")[1]}
                      </h1>
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      className="dark:bg-white dark:text-black"
                    >
                      Tip: open DevTools console for an easter egg
                    </TooltipContent>
                  </Tooltip>
                </BlurIn>
                <BlurIn delay={0.7}>
                  <p
                    className={cn(
                      "md:self-start mt-4 font-medium text-base sm:text-lg md:text-xl text-slate-700 dark:text-zinc-300 ml-1 md:ml-3",
                      "cursor-default whitespace-normal max-w-[90vw]"
                    )}
                  >
                    AI Systems Engineer &amp; Full-Stack Developer
                  </p>
                  <p className="mt-2 ml-1 md:ml-3 text-xs sm:text-sm text-slate-500 dark:text-zinc-400 font-mono">
                    10 Shipped Systems · Multi-Tenant SaaS · AI Agents &amp; MCP
                  </p>
                </BlurIn>
              </div>
              <div className="mt-8 md:ml-2 flex flex-col gap-3 w-full max-w-xs sm:w-auto">
                <div className="flex gap-3">
                  <Link href="#projects" className="flex-1">
                    <BoxReveal delay={0.9} width="100%">
                      <Button className="flex items-center justify-center gap-2 w-full">
                        View Projects
                        <ArrowDownRight size={18} />
                      </Button>
                    </BoxReveal>
                  </Link>
                  <Link
                    href={config.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <BoxReveal delay={1.0} width="100%">
                      <Button variant="outline" className="flex items-center justify-center gap-2 w-full">
                        <File size={18} />
                        <span>Resume</span>
                      </Button>
                    </BoxReveal>
                  </Link>
                </div>
                <div className="md:self-start flex gap-3">
                  <Link href="/3d/contact">
                    <Button variant={"outline"} className="block w-full overflow-hidden">
                      Contact
                    </Button>
                  </Link>
                  <Link
                    href={config.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                  >
                    <Button variant={"outline"} size="icon" aria-label="GitHub">
                      <SiGithub size={20} role={undefined} aria-hidden="true" />
                    </Button>
                  </Link>
                  <Link
                    href={config.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                  >
                    <Button variant={"outline"} size="icon" aria-label="LinkedIn">
                      <SiLinkedin size={20} role={undefined} aria-hidden="true" />
                    </Button>
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </section>
  );
};

export default HeroSection;
