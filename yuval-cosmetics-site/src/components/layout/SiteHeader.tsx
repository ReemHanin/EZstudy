"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site.config";
import { getBookingHref } from "@/lib/links";
import { NAV_ITEMS } from "@/lib/nav";
import { ButtonLink } from "../ui/ButtonLink";
import { Logo } from "./Logo";

/** כותרת עליונה דביקה. מתהפכת לרקע מלא בגלילה, ותפריט נייד נגיש. */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const booking = getBookingHref(siteConfig);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-soft ${
        scrolled || open
          ? "border-b border-gold/25 bg-ivory/85 backdrop-blur-md shadow-[0_10px_40px_-30px_rgb(58_47_51/0.5)]"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#top" aria-label={`${siteConfig.business.name} — חזרה לראש העמוד`} className="rounded-md">
          <Logo />
        </a>

        <nav aria-label="ניווט ראשי" className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink-soft transition-colors duration-300 hover:text-gold-deep"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ButtonLink href={booking.href} external={booking.external} className="min-h-10 px-5 py-2">
              {siteConfig.booking.primaryLabel}
            </ButtonLink>
          </div>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-gold/50 text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "סגירת תפריט" : "פתיחת תפריט"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="relative block h-3.5 w-5" aria-hidden="true">
              <span
                className={`absolute inset-x-0 top-0 h-px bg-current transition-transform duration-500 ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute inset-x-0 bottom-0 h-px bg-current transition-transform duration-500 ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-gold/20 bg-ivory/95 backdrop-blur-md transition-[max-height,opacity] duration-700 ease-soft lg:hidden ${
          open ? "max-h-[32rem] opacity-100" : "pointer-events-none max-h-0 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav aria-label="ניווט נייד" className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-6 sm:px-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 text-base text-ink transition-colors hover:bg-blush/60 hover:text-gold-deep"
            >
              {item.label}
            </a>
          ))}
          <ButtonLink
            href={booking.href}
            external={booking.external}
            className="mt-3 w-full"
          >
            {siteConfig.booking.primaryLabel}
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
