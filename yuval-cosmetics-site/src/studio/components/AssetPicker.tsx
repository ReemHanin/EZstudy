"use client";

import { useEffect, useState } from "react";
import { deleteAsset, getAsset, newId, putAsset, shrinkImage } from "../lib/assets";
import { ASSET_PREFIX, isAssetRef } from "../lib/model";
import { Button } from "./ui";

/** מציג תצוגה מקדימה של נכס מקומי (asset:<id>) או של נתיב סטטי. */
function useAssetPreview(value: string): string | null {
  const [loaded, setLoaded] = useState<{ ref: string; url: string | null }>({ ref: "", url: null });

  useEffect(() => {
    if (!isAssetRef(value)) return;
    let objectUrl: string | null = null;
    let cancelled = false;
    getAsset(value.slice(ASSET_PREFIX.length)).then((asset) => {
      if (cancelled) return;
      objectUrl = asset ? URL.createObjectURL(asset.blob) : null;
      setLoaded({ ref: value, url: objectUrl });
    });
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [value]);

  if (!isAssetRef(value)) return value || null;
  return loaded.ref === value ? loaded.url : null;
}

interface AssetPickerProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** כשמוגדר — מחיקת נכס מהאחסון בעת החלפה/הסרה */
  allowRemove?: boolean;
}

/** בחירת תמונה מהמחשב. התמונה נשמרת מקומית בדפדפן ומוקטנת. */
export function AssetPicker({ label, value, onChange, allowRemove = true }: AssetPickerProps) {
  const preview = useAssetPreview(value);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const { blob, mime } = await shrinkImage(file);
      const id = newId();
      await putAsset({ id, blob, name: file.name, mime });
      if (isAssetRef(value)) await deleteAsset(value.slice(ASSET_PREFIX.length)).catch(() => undefined);
      onChange(`${ASSET_PREFIX}${id}`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "העלאת התמונה נכשלה");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (isAssetRef(value)) await deleteAsset(value.slice(ASSET_PREFIX.length)).catch(() => undefined);
    onChange("");
  }

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-highlight/30 bg-background p-3">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <div className="flex items-center gap-3">
        <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-tint">
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element -- תצוגה מקדימה מקומית
            <img src={preview} alt="" className="size-full object-cover" />
          ) : (
            <span className="text-xs text-foreground-muted">ללא תמונה</span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <label className="inline-flex min-h-10 cursor-pointer items-center rounded-full border border-highlight/50 bg-surface px-4 text-sm text-foreground hover:border-highlight">
            {busy ? "מעבד…" : isAssetRef(value) ? "החלפת תמונה" : "העלאת תמונה"}
            <input type="file" accept="image/*" className="sr-only" onChange={(e) => handleFile(e.target.files?.[0])} disabled={busy} />
          </label>
          {allowRemove && value && (
            <Button variant="ghost" onClick={remove}>
              הסרה
            </Button>
          )}
        </div>
      </div>
      {error && <span className="text-xs text-red-700">{error}</span>}
    </div>
  );
}
