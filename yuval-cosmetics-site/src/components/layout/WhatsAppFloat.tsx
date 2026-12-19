import { getWhatsAppHref } from "@/lib/links";
import type { SiteConfig } from "@/types/site";

/** כפתור וואטסאפ צף. מוצג רק כשהוגדר מספר אמיתי; אחרת אינו מוצג כלל. */
export function WhatsAppFloat({ config }: { config: SiteConfig }) {
  const target = getWhatsAppHref(config);
  if (!target) return null;

  return (
    <a
      href={target.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="שליחת הודעה בוואטסאפ"
      className="fixed end-5 bottom-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_24px_-14px_rgb(37_211_102/0.8)] transition duration-500 ease-soft hover:scale-105 sm:end-8 sm:bottom-8"
    >
      <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.12c-.25.7-1.45 1.34-2 1.42-.52.08-1.19.11-1.92-.12-.44-.14-1-.33-1.73-.64-3.04-1.31-5.02-4.37-5.17-4.57-.15-.2-1.24-1.65-1.24-3.15 0-1.5.78-2.23 1.06-2.54.28-.3.61-.38.81-.38.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.85 2.08.93 2.23.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.3.15.47.13.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.28.1 1.77.84 2.07.99.3.15.5.22.57.35.08.12.08.72-.17 1.42Z" />
      </svg>
    </a>
  );
}
