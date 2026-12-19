import Link from "next/link";
import type { ReactNode } from "react";

/** מעטפת Website Studio — כלי פנימי. מוסתר ממנועי חיפוש (noindex מהשורש). */
import { notFound } from "next/navigation";
import { isStudioMode } from "@/lib/mode";

export default function StudioLayout({ children }: { children: ReactNode }) {
  if (!isStudioMode) notFound();
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="border-b border-highlight/25 bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <Link href="/studio" className="flex flex-col leading-tight">
            <span className="text-base font-medium text-foreground">Website Studio</span>
            <span className="text-xs text-foreground-muted">כלי פנימי · לשימוש פנימי בלבד</span>
          </Link>
          <nav aria-label="ניווט Studio" className="flex items-center gap-4 text-sm text-foreground-muted">
            <Link href="/studio" className="hover:text-foreground">אתרים</Link>
            <Link href="/studio/new" className="hover:text-foreground">אתר חדש</Link>
            <Link href="/" className="hover:text-foreground">לאתר הראשי</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">{children}</main>
    </div>
  );
}
