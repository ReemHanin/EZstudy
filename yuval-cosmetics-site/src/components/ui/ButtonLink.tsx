import type { ReactNode } from "react";

type Variant = "primary" | "secondary";

interface ButtonLinkProps {
  /** null = לא הוגדר יעד אמיתי: הכפתור מוצג כלא פעיל ואינו מפנה לשום מקום */
  href: string | null;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}

const variants: Record<Variant, string> = {
  primary: "bg-ink text-ivory hover:bg-gold-deep",
  secondary: "border border-gold/60 bg-ivory text-ink hover:border-gold-deep",
};

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 py-3 text-sm font-medium tracking-wide transition duration-500 ease-soft active:scale-[0.98] sm:text-base";

const inactive = "cursor-not-allowed border border-dashed border-gold/60 bg-transparent text-ink-soft";

/** כפתור קישור אחיד. בלי יעד אמיתי הוא מוצג כלא פעיל (נגיש ל-Screen Reader כ-disabled). */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  ariaLabel,
}: ButtonLinkProps) {
  if (href === null) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        aria-label={ariaLabel}
        title="הזמנת תורים תהיה זמינה בקרוב"
        className={`${base} ${inactive} ${className}`}
      >
        {children}
      </button>
    );
  }

  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      aria-label={ariaLabel}
      {...externalProps}
    >
      {children}
    </a>
  );
}
