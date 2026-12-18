import type { MetadataRoute } from "next";

/** גרסת הדגמה בלבד: חוסם את כל מנועי החיפוש מאינדוקס. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
