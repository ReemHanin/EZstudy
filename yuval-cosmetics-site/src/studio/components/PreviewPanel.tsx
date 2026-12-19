"use client";

import { useEffect, useState } from "react";
import { Button } from "./ui";

type Device = "mobile" | "desktop";

/**
 * תצוגה מקדימה של האתר המלא בתוך iframe. מובייל = רוחב 390px אמיתי, כך שמדיה-קוורי
 * פועלים בדיוק כמו בטלפון. הרענון מתבצע אוטומטית אחרי שינוי.
 */
export function PreviewPanel({ src, version }: { src: string; version: string }) {
  const [device, setDevice] = useState<Device>("mobile");
  const [key, setKey] = useState(version);

  useEffect(() => {
    const timer = setTimeout(() => setKey(version), 500);
    return () => clearTimeout(timer);
  }, [version]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant={device === "mobile" ? "primary" : "secondary"} onClick={() => setDevice("mobile")} aria-pressed={device === "mobile"}>
          מובייל
        </Button>
        <Button variant={device === "desktop" ? "primary" : "secondary"} onClick={() => setDevice("desktop")} aria-pressed={device === "desktop"}>
          מחשב
        </Button>
        <span className="text-xs text-foreground-muted">התצוגה מתעדכנת אוטומטית אחרי כל שינוי.</span>
      </div>
      <div className="flex justify-center overflow-auto rounded-2xl border border-highlight/25 bg-tint-alt/40 p-4">
        <iframe
          key={key}
          title="תצוגה מקדימה של האתר"
          src={`${src}&v=${encodeURIComponent(key)}`}
          style={{ width: device === "mobile" ? 390 : "100%", maxWidth: "100%", height: device === "mobile" ? 760 : 820 }}
          className="rounded-[1.5rem] border border-highlight/40 bg-background shadow-sm"
        />
      </div>
    </div>
  );
}
