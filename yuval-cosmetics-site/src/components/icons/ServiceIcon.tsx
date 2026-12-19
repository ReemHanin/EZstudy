import type { ServiceIconId } from "@/types/site";

interface ServiceIconProps {
  id: ServiceIconId;
  className?: string;
}

/** אייקוני קו עדינים לכל שירות. מסומנים aria-hidden — הכותרת נושאת את המשמעות. */
const paths: Record<ServiceIconId, React.ReactNode> = {
  "nail-polish": (
    <>
      <path d="M9 3.5h6a1 1 0 0 1 1 1V9H8V4.5a1 1 0 0 1 1-1Z" />
      <path d="M8 9h8v2.5a4 4 0 0 1-8 0V9Z" />
      <path d="M12 15.5v5" />
    </>
  ),
  anatomic: (
    <>
      <path d="M7 19c0-6 2-12 5-14 3 2 5 8 5 14" />
      <path d="M9.5 19c0-3.5 1-7 2.5-8.5 1.5 1.5 2.5 5 2.5 8.5" />
      <path d="M4 21h16" />
    </>
  ),
  "nail-extensions": (
    <>
      <path d="M6 20c0-6.5 1.5-12 6-16 4.5 4 6 9.5 6 16" />
      <path d="M9 20v-5M12 20v-7M15 20v-5" />
    </>
  ),
  facial: (
    <>
      <path d="M12 3c-3.5 4.2-6 7.6-6 11a6 6 0 0 0 12 0c0-3.4-2.5-6.8-6-11Z" />
      <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
    </>
  ),
  lashes: (
    <>
      <path d="M4 9.5c4.5-2.5 11.5-2.5 16 0" />
      <path d="M6.5 12.5 4.5 16M10 13.5l-1 3.5M14 13.5l1 3.5M17.5 12.5l2 3.5" />
    </>
  ),
  brows: (
    <>
      <path d="M3.5 13.5c2.5-3.5 5.5-4.5 8.5-3.2" />
      <path d="M12 10.3c2.4-2.4 5.5-3 8.5 0" />
      <path d="M5 17.5h14" />
    </>
  ),
};

export function ServiceIcon({ id, className = "" }: ServiceIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {paths[id]}
    </svg>
  );
}
