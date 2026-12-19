import type { MetadataRoute } from "next";

// dynamic = "force-static": נדרש לייצוא סטטי (output: "export").
export const dynamic = "force-static";

/** חוסם את כל מנועי החיפוש מאינדוקס — כל הפריסות הן לא-ציבוריות עד להחלטה מפורשת. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
