// בודק שפלט הבנייה הציבורית אינו מכיל את Website Studio ואף לא מזהה פנימי שלו.
// שימוש: node scripts/verify-public-build.mjs <outDir>
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2] ?? "out";
if (!existsSync(dir)) {
  console.error(`לא נמצאה תיקיית פלט: ${dir}`);
  process.exit(1);
}

const forbiddenPaths = ["studio", "studio.html", "studio.txt"];
const forbiddenText = ["website-studio.sites.v1", "Website Studio", "כלי פנימי", "builtin:"];
const problems = [];

function walk(current) {
  for (const name of readdirSync(current)) {
    const full = join(current, name);
    const rel = full.slice(dir.length + 1);
    if (statSync(full).isDirectory()) {
      if (rel === "studio" || rel.startsWith("studio/")) problems.push(`נתיב ניהול בפלט: ${rel}`);
      walk(full);
    } else {
      if (forbiddenPaths.includes(rel)) problems.push(`קובץ ניהול בפלט: ${rel}`);
      if (/\.(html|js|txt|json|css)$/.test(name)) {
        const text = readFileSync(full, "utf8");
        for (const needle of forbiddenText) {
          if (text.includes(needle)) problems.push(`"${needle}" נמצא ב-${rel}`);
        }
      }
    }
  }
}
walk(dir);

if (problems.length) {
  console.error("בדיקת הפריסה הציבורית נכשלה:");
  for (const p of problems) console.error(" -", p);
  process.exit(1);
}
console.log("בדיקת הפריסה הציבורית עברה: אין נתיבי ניהול או תוכן סטודיו בפלט.");
