"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

type ProjectGalleryProps = {
  images: string[];
  title: string;
};

export default function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") setActive((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft")
        setActive((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, images.length]);

  if (!images || images.length === 0) return null;

  return (
    <div className="space-y-3">
      {/* Main Featured Frame */}
      <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.1] group">
        <img
          src={images[active]}
          alt={`${title} screenshot ${active + 1}`}
          onClick={() => setLightbox(true)}
          className="w-full h-full object-cover cursor-zoom-in"
        />

        <div className="absolute top-3 right-3 flex items-center gap-2">
          <span className="font-mono tabular-nums text-[11px] px-2.5 py-1 rounded-md bg-white/90 dark:bg-zinc-950/90 text-zinc-900 dark:text-zinc-100 border border-black/10 dark:border-white/10 shadow-sm">
            {active + 1} / {images.length}
          </span>
          <button
            type="button"
            aria-label="Expand image"
            onClick={() => setLightbox(true)}
            className="w-8 h-8 rounded-md bg-white/90 dark:bg-zinc-950/90 text-zinc-900 dark:text-zinc-100 border border-black/10 dark:border-white/10 flex items-center justify-center shadow-sm hover:scale-105 transition"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={() =>
                setActive((i) => (i - 1 + images.length) % images.length)
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 dark:bg-zinc-950/85 border border-black/10 dark:border-white/15 text-zinc-900 dark:text-white flex items-center justify-center shadow-md hover:scale-105 transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => setActive((i) => (i + 1) % images.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 dark:bg-zinc-950/85 border border-black/10 dark:border-white/15 text-zinc-900 dark:text-white flex items-center justify-center shadow-md hover:scale-105 transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails Strip */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Show screenshot ${idx + 1}`}
              className={`relative shrink-0 w-24 sm:w-28 aspect-[16/10] rounded-lg overflow-hidden border-2 transition ${
                idx === active
                  ? "border-indigo-600 dark:border-indigo-400"
                  : "border-transparent opacity-65 hover:opacity-100"
              }`}
            >
              <img
                src={src}
                alt={`${title} thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Overlay */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightbox(false)}
        >
          <button
            type="button"
            aria-label="Close fullscreen preview"
            onClick={() => setLightbox(false)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive((i) => (i - 1 + images.length) % images.length);
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive((i) => (i + 1) % images.length);
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <img
            src={images[active]}
            alt={`${title} fullscreen ${active + 1}`}
            className="max-w-full max-h-[88vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
