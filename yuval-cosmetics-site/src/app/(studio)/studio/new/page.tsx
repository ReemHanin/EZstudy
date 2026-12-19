import { notFound } from "next/navigation";
import { isStudioMode } from "@/lib/mode";
import { NewSite } from "@/studio/components/NewSite";

export default function NewSitePage() {
  if (!isStudioMode) notFound();
  return <NewSite />;
}
