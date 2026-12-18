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
    <Reveal className={`flex flex-col gap-4 ${alignment}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="text-4xl leading-tight text-ink sm:text-5xl">{title}</h2>
      <span className="hairline" aria-hidden="true" />
      {subtitle && <p className="max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">{subtitle}</p>}
    </Reveal>
  );
}
