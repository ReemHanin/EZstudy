import { notFound } from "next/navigation";
import { isStudioMode } from "@/lib/mode";
import { Suspense } from "react";
import { PreviewRoute } from "@/studio/components/RoutedPages";

export default function Page() {
  if (!isStudioMode) notFound();
  return (
    <Suspense fallback={<p className="text-sm text-foreground-muted">טוען…</p>}>
      <PreviewRoute />
    </Suspense>
  );
}
