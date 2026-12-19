import { getNavItems } from "@/lib/nav";
import { Logo } from "./Logo";
import type { SiteConfig } from "@/types/site";

/** פוטר: לוגו, ניווט מהיר, ורשתות חברתיות. */
export function SiteFooter({ config }: { config: SiteConfig }) {
  const { business, social, contact } = config;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-highlight/25 bg-tint/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-3 sm:px-8">
        <div className="flex flex-col gap-4">
          <Logo config={config} />
          <p className="max-w-xs text-sm leading-relaxed text-foreground-muted">{business.description}</p>
        </div>

        <nav aria-label="ניווט בתחתית העמוד" className="flex flex-col gap-3 text-sm text-foreground-muted">
          <span className="eyebrow">ניווט</span>
          {getNavItems(config).map((item) => (
            <a key={item.href} href={item.href} className="hover:text-highlight-strong">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-3 text-sm text-foreground-muted">
          <span className="eyebrow">עקבו אחרינו</span>
          {social.instagramUrl && (
            <a
              href={social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 hover:text-highlight-strong"
            >
              <span>Instagram{social.instagramHandle ? ` · @${social.instagramHandle}` : ""}</span>
            </a>
          )}
          <span>{contact.city}, ישראל</span>
        </div>
      </div>

      <div className="border-t border-highlight/20">
        <p className="mx-auto max-w-6xl px-5 py-6 text-center text-xs tracking-wide text-foreground-muted sm:px-8">
          © {year} {business.name}. כל הזכויות שמורות.
        </p>
      </div>
    </footer>
  );
}
