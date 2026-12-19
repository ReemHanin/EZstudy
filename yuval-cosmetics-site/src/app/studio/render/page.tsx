import { notFound } from "next/navigation";
import { isStudioMode } from "@/lib/mode";
import { Suspense } from "react";
import { RenderRoute } from "@/studio/components/RoutedPages";

/** מסמך התצוגה המקדימה בתוך ה-iframe: רץ באותו מקור כדי לקרוא טיוטות ותמונות מהדפדפן. */
export default function Page() {
  if (!isStudioMode) notFound();
  return (
    <Suspense fallback={null}>
      <RenderRoute />
    </Suspense>
  );
}
