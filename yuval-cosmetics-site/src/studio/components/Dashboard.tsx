"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useMounted } from "../lib/hooks";
import { builtinEntries, deleteDraft, duplicateSite, isBuiltinId, listDrafts } from "../lib/storage";
import { exportSite } from "../lib/exporter";
import { getSite } from "../lib/storage";
import type { StudioSite } from "../lib/model";
import { Button, Notice, PageTitle } from "./ui";

interface Row {
  id: string;
  name: string;
  slug: string;
  kind: "builtin" | "draft";
  updatedAt: string | null;
}

function buttonLink(href: string, label: string, primary = false) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-10 items-center rounded-full px-4 text-sm font-medium transition ${
        primary ? "bg-foreground text-surface hover:opacity-90" : "border border-highlight/50 bg-surface text-foreground hover:border-highlight"
      }`}
    >
      {label}
    </Link>
  );
}

/** מסך הניהול הראשי: אתרים מובנים וטיוטות, עם פעולות עריכה, שכפול, תצוגה מקדימה וייצוא. */
export function Dashboard() {
  const router = useRouter();
  const mounted = useMounted();
  const [revision, setRevision] = useState(0);
  const [message, setMessage] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const rows: Row[] = mounted
    ? [
        ...listDrafts().map((draft: StudioSite) => ({
          id: draft.id,
          name: draft.config.business.name || "ללא שם",
          slug: draft.slug,
          kind: "draft" as const,
          updatedAt: draft.updatedAt,
        })),
        ...builtinEntries().map((entry) => ({
          id: entry.id,
          name: entry.config.business.name,
          slug: entry.builtinKey,
          kind: "builtin" as const,
          updatedAt: null,
        })),
      ]
    : [];
  void revision;

  function refresh() {
    setRevision((r) => r + 1);
  }

  async function run(id: string, action: () => Promise<void>, done: string) {
    setBusyId(id);
    setMessage(null);
    try {
      await action();
      setMessage(done);
      refresh();
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : "הפעולה נכשלה");
    } finally {
      setBusyId(null);
    }
  }

  async function copyAndEdit(id: string) {
    setBusyId(id);
    const copy = await duplicateSite(id, "copy");
    router.push(`/studio/edit?id=${encodeURIComponent(copy.id)}`);
  }

  return (
    <div className="flex flex-col gap-8">
      <PageTitle
        title="אתרים"
        description="כל האתרים במערכת: אתרים מובנים לקריאה בלבד, וטיוטות שנוצרו בסטודיו ונשמרות בדפדפן זה."
        actions={buttonLink("/studio/new", "אתר חדש", true)}
      />

      {message && <Notice tone="info">{message}</Notice>}

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {rows.map((row) => {
          const builtin = isBuiltinId(row.id);
          const busy = busyId === row.id;
          return (
            <li key={row.id}>
              <article className="flex h-full flex-col gap-5 rounded-2xl border border-highlight/25 bg-surface p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <h2 className="text-lg text-foreground">{row.name}</h2>
                    <span dir="ltr" className="font-mono text-xs text-foreground-muted">
                      {row.slug}
                    </span>
                  </div>
                  <span className={`shrink-0 rounded-full px-3 py-1 text-xs ${builtin ? "bg-tint-alt text-foreground" : "bg-tint text-foreground"}`}>
                    {builtin ? "מובנה · לקריאה בלבד" : "טיוטה"}
                  </span>
                </div>
                {row.updatedAt && <p className="text-xs text-foreground-muted">עודכן {new Date(row.updatedAt).toLocaleString("he-IL")}</p>}

                <div className="mt-auto flex flex-wrap gap-2">
                  {buttonLink(`/studio/preview?${builtin ? `builtin=${encodeURIComponent(row.id.replace("builtin:", ""))}` : `id=${encodeURIComponent(row.id)}`}`, "תצוגה מקדימה")}
                  {builtin ? (
                    <Button variant="primary" onClick={() => copyAndEdit(row.id)} disabled={busy}>
                      עריכה (עותק)
                    </Button>
                  ) : (
                    buttonLink(`/studio/edit?id=${encodeURIComponent(row.id)}`, "עריכה", true)
                  )}
                  <Button onClick={() => run(row.id, async () => {
                    await duplicateSite(row.id, "copy");
                  }, "השכפול נוצר בהצלחה.")} disabled={busy}>
                    שכפול
                  </Button>
                  <Button
                    onClick={async () => {
                      const site = getSite(row.id);
                      if (!site) return;
                      setBusyId(row.id);
                      try {
                        const count = await exportSite(site);
                        setMessage(`הייצוא הורד: קובץ הגדרות ו-${count} תמונות.`);
                      } finally {
                        setBusyId(null);
                      }
                    }}
                    disabled={busy}
                  >
                    ייצוא
                  </Button>
                  {!builtin && (
                    <Button
                      variant="danger"
                      disabled={busy}
                      onClick={() => {
                        if (window.confirm(`למחוק את הטיוטה "${row.name}"? הפעולה אינה הפיכה.`)) {
                          run(row.id, () => deleteDraft(row.id), "הטיוטה נמחקה.");
                        }
                      }}
                    >
                      מחיקה
                    </Button>
                  )}
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
