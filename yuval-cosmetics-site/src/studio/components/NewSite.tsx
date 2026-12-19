"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { createSiteConfig } from "../lib/presets";
import { createDraft } from "../lib/storage";

/** יצירת טיוטה חדשה עם ערכי ברירת מחדל, ומעבר מיידי לאשף העריכה. */
export function NewSite() {
  const router = useRouter();
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const draft = createDraft(
      createSiteConfig({ name: "", nameHebrew: "", city: "", industryId: "general-beauty", paletteId: "cream-gold", demo: false }),
      null,
      `site-${Date.now().toString(36)}`,
    );
    router.replace(`/studio/edit?id=${encodeURIComponent(draft.id)}`);
  }, [router]);

  return <p className="text-sm text-foreground-muted">יוצר טיוטה חדשה…</p>;
}
