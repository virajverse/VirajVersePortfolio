"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";
import { usePointerFine } from "@/hooks/v2/use-pointer-fine";

type SpotlightCardProps = React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
};

export default function SpotlightCard({
  children,
  className,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = usePointerFine();

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!fine || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className={cn(
        "relative group/spot overflow-hidden rounded-2xl",
        className
      )}
      {...rest}
    >
      {fine && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px opacity-0 group-hover/spot:opacity-100 transition-opacity duration-300 z-10 rounded-2xl"
          style={{
            background:
              "radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), rgba(79, 70, 229, 0.14), transparent 60%)",
          }}
        />
      )}
      {children}
    </div>
  );
}
