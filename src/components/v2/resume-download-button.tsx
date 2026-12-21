"use client";

import React from "react";
import { Download } from "lucide-react";
import { openResumeDownloadModal } from "./resume-download-modal";
import { cn } from "@/lib/utils";

type ResumeDownloadButtonProps = {
  label?: string;
  className?: string;
  showIcon?: boolean;
};

export default function ResumeDownloadButton({
  label = "Download Resume",
  className,
  showIcon = true,
}: ResumeDownloadButtonProps) {
  return (
    <button
      type="button"
      onClick={openResumeDownloadModal}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl bg-zinc-950 hover:bg-indigo-600 dark:bg-white dark:hover:bg-indigo-500 dark:hover:text-white text-white dark:text-zinc-950 text-xs font-semibold transition",
        className
      )}
    >
      {showIcon && <Download className="w-3.5 h-3.5" aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
}
