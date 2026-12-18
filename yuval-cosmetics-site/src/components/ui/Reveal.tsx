"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** עיכוב בכניסה במילישניות — לאפקט מדורג בין כרטיסיות */
  delay?: number;
  className?: string;
}

/**
 * עוטף שמציג את התוכן בעדינות כשהוא נכנס לאזור התצוגה.
 * מכבד prefers-reduced-motion דרך CSS. ללא JavaScript התוכן נשאר גלוי ב-CSS הרגיל.
 */
export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      // דפדפנים ישנים: מציגים את התוכן בפריים הבא, בלי להסתיר אותו
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const style = { "--reveal-delay": `${delay}ms` } as CSSProperties;

  return (
    <div ref={ref} className={`reveal ${className}`} style={style} data-visible={visible}>
      {children}
    </div>
  );
}
