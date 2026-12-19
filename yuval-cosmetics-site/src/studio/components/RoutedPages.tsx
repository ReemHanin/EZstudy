"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useMounted } from "../lib/hooks";
import { SiteHome } from "@/components/site/SiteHome";
import type { SiteConfig } from "@/types/site";
import { Wizard } from "./Wizard";
import { PreviewPanel } from "./PreviewPanel";
import { Notice, PageTitle } from "./ui";
import { resolveAssetsForPreview } from "../lib/resolve";
import { getSite, isBuiltinId } from "../lib/storage";
import { BUILTIN_PREFIX } from "../lib/storage";
import { sites } from "@/config/site.config";

function siteIdFromParams(params: URLSearchParams): string | null {
  const id = params.get("id");
  if (id) return id;
  const builtin = params.get("builtin");
  if (builtin && builtin in sites) return `${BUILTIN_PREFIX}${builtin}`;
  return null;
}

export function EditPage() {
  const params = useSearchParams();
  const id = params.get("id");
  if (!id) return <Notice tone="error">חסר מזהה אתר. <Link href="/studio" className="underline">לרשימת האתרים</Link></Notice>;
  return <Wizard key={id} siteId={id} />;
}

export function PreviewRoute() {
  const params = useSearchParams();
  const id = siteIdFromParams(params);
  const mounted = useMounted();
  const site = mounted && id ? getSite(id) : null;
  const ready = mounted;

  if (!ready) return <p className="text-sm text-foreground-muted">טוען…</p>;
  if (!id || !site) return <Notice tone="error">האתר לא נמצא. <Link href="/studio" className="underline">לרשימת האתרים</Link></Notice>;

  const src = isBuiltinId(id) ? `/studio/render?builtin=${encodeURIComponent(id.replace(BUILTIN_PREFIX, ""))}` : `/studio/render?id=${encodeURIComponent(id)}`;
  const editable = !isBuiltinId(id);

  return (
    <div className="flex flex-col gap-6">
      <PageTitle
        title={`תצוגה מקדימה: ${site.config.business.name}`}
        description="מובייל ומחשב מוצגים ברוחב אמיתי. כל שינוי בעריכה מתעדכן כאן."
        actions={
          <>
            {editable ? (
              <Link href={`/studio/edit?id=${encodeURIComponent(id)}`} className="inline-flex min-h-10 items-center rounded-full bg-foreground px-5 text-sm text-surface">
                חזרה לעריכה
              </Link>
            ) : null}
            <Link href="/studio" className="inline-flex min-h-10 items-center rounded-full border border-highlight/50 bg-surface px-5 text-sm text-foreground">
              לרשימה
            </Link>
          </>
        }
      />
      <PreviewPanel src={src} version={site.updatedAt} />
    </div>
  );
}

export function RenderRoute() {
  const params = useSearchParams();
  const id = siteIdFromParams(params);
  const mounted = useMounted();
  const site = mounted && id ? getSite(id) : null;
  const version = site ? `${site.id}:${site.updatedAt}` : "";
  const [config, setConfig] = useState<SiteConfig | null>(null);

  useEffect(() => {
    if (!id) return;
    const current = getSite(id);
    if (!current) return;
    let cancelled = false;
    resolveAssetsForPreview(current.config).then((resolved) => {
      if (!cancelled) setConfig(resolved);
    });
    return () => {
      cancelled = true;
    };
  }, [id, version]);

  if (mounted && !site) return <p className="p-6 text-sm">האתר לא נמצא.</p>;
  if (!config) return null;
  return <SiteHome config={config} wrapped />;
}
