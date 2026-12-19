import { Suspense } from "react";
import { EditPage } from "@/studio/components/RoutedPages";

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-foreground-muted">טוען…</p>}>
      <EditPage />
    </Suspense>
  );
}
