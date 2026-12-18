import Link from "next/link";
import { siteConfig } from "@/config/site.config";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="eyebrow">שגיאה 404</p>
      <h1 className="font-display text-4xl text-ink">הדף לא נמצא</h1>
      <p className="max-w-md text-ink-soft">{siteConfig.business.name} — חזרה לעמוד הבית.</p>
      <Link href="/" className="rounded-full bg-ink px-7 py-3 text-sm text-ivory transition hover:bg-gold-deep">
        לעמוד הבית
      </Link>
    </main>
  );
}
