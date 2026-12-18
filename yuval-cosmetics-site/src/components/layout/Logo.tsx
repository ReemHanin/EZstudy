import { siteConfig } from "@/config/site.config";

interface LogoProps {
  className?: string;
}

/** לוגו טקסטואלי: שם העסק באנגלית בגופן הסריף המקורי, ושם בעברית קטן מתחתיו. */
export function Logo({ className = "" }: LogoProps) {
  const { name, nameHebrew } = siteConfig.business;
  return (
    <span className={`inline-flex flex-col leading-none ${className}`} aria-label={`${name} — ${nameHebrew}`}>
      <span className="brand-latin text-2xl tracking-wide whitespace-nowrap text-ink sm:text-[1.7rem]">{name}</span>
      <span className="mt-1.5 flex items-center gap-2 text-[0.62rem] tracking-[0.3em] whitespace-nowrap text-gold-deep">
        <span className="h-px w-5 bg-gold" aria-hidden="true" />
        {nameHebrew}
      </span>
    </span>
  );
}
