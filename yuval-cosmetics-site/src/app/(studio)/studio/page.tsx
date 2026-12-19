import { notFound } from "next/navigation";
import { isStudioMode } from "@/lib/mode";
import { Dashboard } from "@/studio/components/Dashboard";

export default function StudioPage() {
  if (!isStudioMode) notFound();
  return <Dashboard />;
}
