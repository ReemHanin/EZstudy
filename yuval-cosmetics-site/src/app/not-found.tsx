import Link from "next/link";
import { siteConfig } from "@/config/site.config";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="eyebrow">שגיאה 404</p>
      <h1 className="font-display text-4xl text-foreground">הדף לא נמצא</h1>
      <p className="max-w-md text-foreground-muted">{siteConfig.business.name} — חזרה לעמוד הבית.</p>
      <Link href="/" className="rounded-full bg-foreground px-7 py-3 text-sm text-surface transition hover:bg-highlight-strong">
        לעמוד הבית
      </Link>
    </main>
  );
}
