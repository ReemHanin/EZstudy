import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
  /** מזהה לכותרת הראשית, לשימוש ב-aria-labelledby של הסעיף */
  id?: string;
}

/** כותרת סעיף אחידה: קיקר, כותרת בסריף ותת-כותרת. */
export function SectionHeading({ eyebrow, title, subtitle, align = "center", id }: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-start";
  return (
    <Reveal className={`flex flex-col gap-3.5 ${alignment}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">{title}</h2>
      <span className="hairline w-12" aria-hidden="true" />
      {subtitle && <p className="max-w-xl text-base leading-relaxed text-foreground-muted sm:text-lg">{subtitle}</p>}
    </Reveal>
  );
}
