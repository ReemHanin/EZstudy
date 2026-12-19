import { SiteHome } from "@/components/site/SiteHome";
import { siteConfig } from "@/config/site.config";

/** עמוד הבית — מרכיב את האתר מקובץ ההגדרות שנבחר (ברירת מחדל: Yuval Cosmetics). */
export default function HomePage() {
  return <SiteHome config={siteConfig} />;
}
