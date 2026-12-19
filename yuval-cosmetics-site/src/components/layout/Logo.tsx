import type { SiteConfig } from "@/types/site";

interface LogoProps {
  config: SiteConfig;
  className?: string;
}

/** לוגו: תמונה אם הוגדרה, אחרת לוגו טקסטואלי — שם העסק בגופן הסריף המקורי ושם בעברית מתחתיו. */
export function Logo({ config, className = "" }: LogoProps) {
  const { name, nameHebrew, logo } = config.business;

  if (logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- לוגו מקומי או מוזרק מהסטודיו
      <img src={logo} alt={`${name} — ${nameHebrew}`} className={`h-10 w-auto object-contain ${className}`} />
    );
  }

  return (
    <span className={`inline-flex flex-col leading-none ${className}`} aria-label={`${name} — ${nameHebrew}`}>
      <span className="brand-latin text-2xl tracking-wide whitespace-nowrap text-foreground sm:text-[1.7rem]">{name}</span>
      <span className="mt-1.5 flex items-center gap-2 text-[0.62rem] tracking-[0.3em] whitespace-nowrap text-highlight-strong">
        <span className="h-px w-5 bg-highlight" aria-hidden="true" />
        {nameHebrew}
      </span>
    </span>
  );
}
