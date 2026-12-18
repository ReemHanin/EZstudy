"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { siteConfig } from "@/config/site.config";
import type { GalleryImage } from "@/types/site";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const ratioClass: Record<NonNullable<GalleryImage["ratio"]>, string> = {
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  landscape: "aspect-[4/3]",
};

/**
 * גלריית עבודות עם חלון הגדלה (Lightbox) נגיש:
 * מקלדת (חיצים, Esc), לכידת פוקוס בתוך החלון, והחזרת הפוקוס לתמונה שנפתחה.
 */
export function Gallery() {
  const { title, subtitle, images } = siteConfig.gallery;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  const close = useCallback(() => {
    const returnTo = activeIndex;
    setActiveIndex(null);
    if (returnTo !== null) triggerRefs.current[returnTo]?.focus();
  }, [activeIndex]);

  const step = useCallback(
    (delta: number) => {
      setActiveIndex((current) => {
        if (current === null) return current;
        return (current + delta + images.length) % images.length;
      });
    },
    [images.length],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    dialogRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") step(1); // RTL: חץ שמאלי = הבא
      if (event.key === "ArrowRight") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex, close, step]);

  const active = activeIndex !== null ? images[activeIndex] : null;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="gallery-title" eyebrow="גלריה" title={title} subtitle={subtitle} />

        <ul className="mt-16 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {images.map((image, index) => (
            <li key={image.src} className="mb-5 break-inside-avoid">
              <Reveal delay={(index % 3) * 100}>
                <button
                  type="button"
                  ref={(node) => {
                    triggerRefs.current[index] = node;
                  }}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`הגדלת תמונה: ${image.caption ?? image.alt}`}
                  className={`group relative block w-full overflow-hidden rounded-[1.5rem] bg-blush ${ratioClass[image.ratio ?? "portrait"]}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- תמונה זמנית מקומית */}
                  <img
                    src={image.src}
                    alt=""
                    width={800}
                    height={1000}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-[1400ms] ease-soft group-hover:scale-105"
                  />
                  <span className="absolute inset-x-4 bottom-4 translate-y-2 rounded-full bg-ivory/90 px-4 py-2 text-start text-sm text-ink opacity-0 transition duration-500 ease-soft group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    {image.caption ?? image.alt}
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/85 p-5 backdrop-blur-sm"
          onClick={close}
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-full w-full max-w-3xl flex-col items-center gap-4 outline-none"
          >
            <h3 id={titleId} className="sr-only">
              {active.caption ?? active.alt}
            </h3>
            {/* eslint-disable-next-line @next/next/no-img-element -- תמונה זמנית מקומית */}
            <img
              src={active.src}
              alt={active.alt}
              width={1000}
              height={1000}
              className="max-h-[78dvh] w-auto max-w-full rounded-2xl object-contain shadow-soft"
            />
            <p className="text-sm text-ivory/90">{active.caption}</p>

            <div className="flex w-full items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="התמונה הבאה"
                className="inline-flex size-11 items-center justify-center rounded-full bg-ivory/15 text-ivory transition hover:bg-ivory/30"
              >
                <span aria-hidden="true">←</span>
              </button>
              <span className="text-xs tracking-widest text-ivory/70">
                {(activeIndex ?? 0) + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="התמונה הקודמת"
                className="inline-flex size-11 items-center justify-center rounded-full bg-ivory/15 text-ivory transition hover:bg-ivory/30"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>

            <button
              type="button"
              onClick={close}
              className="absolute -top-3 -end-3 inline-flex size-10 items-center justify-center rounded-full bg-ivory text-ink shadow-soft transition hover:bg-blush"
              aria-label="סגירת התמונה"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
