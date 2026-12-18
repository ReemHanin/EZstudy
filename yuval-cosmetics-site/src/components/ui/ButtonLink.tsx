import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-ivory shadow-[0_14px_30px_-16px_rgb(58_47_51/0.6)] hover:bg-gold-deep hover:shadow-[0_18px_36px_-16px_rgb(156_122_67/0.7)]",
  secondary: "border border-gold/70 bg-ivory/60 text-ink hover:border-gold-deep hover:bg-ivory",
  ghost: "text-ink hover:text-gold-deep",
};

/** כפתור קישור אחיד (פנימי או חיצוני) עם מצבי hover ו-focus נגישים. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  ariaLabel,
}: ButtonLinkProps) {
  const base =
    "inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 py-3 text-sm font-medium tracking-wide transition duration-500 ease-soft active:scale-[0.98] sm:text-base";
  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <a href={href} className={`${base} ${variants[variant]} ${className}`} aria-label={ariaLabel} {...externalProps}>
      {children}
    </a>
  );
}
