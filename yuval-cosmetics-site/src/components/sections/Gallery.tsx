"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { GalleryImage } from "@/types/site";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import type { SiteConfig } from "@/types/site";

const ratioClass: Record<NonNullable<GalleryImage["ratio"]>, string> = {
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  landscape: "aspect-[4/3]",
};

/**
 * גלריית עבודות עם חלון הגדלה (Lightbox) נגיש:
 * מקלדת (חיצים, Esc), לכידת פוקוס בתוך החלון, והחזרת הפוקוס לתמונה שנפתחה.
 */
export function Gallery({ config }: { config: SiteConfig }) {
  const { title, subtitle, images } = config.gallery;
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
  if (images.length === 0) return null;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-surface py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="gallery-title" eyebrow="גלריה" title={title} subtitle={subtitle} />

        {/* שתי עמודות במובייל, שלוש בדסקטופ */}
        <ul className="mt-12 columns-2 gap-3 sm:gap-5 lg:columns-3">
          {images.map((image, index) => (
            <li key={image.src} className="mb-3 break-inside-avoid sm:mb-5">
              <Reveal delay={(index % 3) * 100}>
                <button
                  type="button"
                  ref={(node) => {
                    triggerRefs.current[index] = node;
                  }}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`הגדלת תמונה: ${image.caption ?? image.alt}`}
                  className={`group relative block w-full overflow-hidden rounded-[1.25rem] bg-tint ${ratioClass[image.ratio ?? "portrait"]}`}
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
                  <span className="absolute inset-x-3 bottom-3 rounded-full bg-surface px-3 py-1.5 text-start text-xs text-foreground opacity-0 transition duration-500 ease-soft group-hover:opacity-100 group-focus-visible:opacity-100 sm:inset-x-4 sm:bottom-4 sm:px-4 sm:py-2 sm:text-sm">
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
          className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/90 p-5"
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
            <p className="text-sm text-surface/90">{active.caption}</p>

            <div className="flex w-full items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="התמונה הבאה"
                className="inline-flex size-11 items-center justify-center rounded-full bg-surface/15 text-surface transition hover:bg-surface/30"
              >
                <span aria-hidden="true">←</span>
              </button>
              <span className="text-xs tracking-widest text-surface/70">
                {(activeIndex ?? 0) + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="התמונה הקודמת"
                className="inline-flex size-11 items-center justify-center rounded-full bg-surface/15 text-surface transition hover:bg-surface/30"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>

            <button
              type="button"
              onClick={close}
              className="absolute -top-3 -end-3 inline-flex size-10 items-center justify-center rounded-full bg-surface text-foreground shadow-soft transition hover:bg-tint"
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
