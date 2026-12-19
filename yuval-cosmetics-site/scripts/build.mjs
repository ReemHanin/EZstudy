// בנייה מבוקרת לפי מצב:
//   public  — אתרי לקוחות בלבד. תיקיות הסטודיו מועברות זמנית מחוץ ל-src/app כך שאינן נבנות
//             ואינן נכללות בפלט. לאחר הבנייה הן מוחזרות (גם בכשל), והפלט נבדק.
//   studio  — בנייה פנימית הכוללת את הסטודיו.
// שימוש: node scripts/build.mjs <public|studio>
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, renameSync, rmSync } from "node:fs";
import { join } from "node:path";

const mode = process.argv[2];
if (mode !== "public" && mode !== "studio") {
  console.error("שימוש: node scripts/build.mjs <public|studio>");
  process.exit(1);
}

const root = process.cwd();
const holdDir = join(root, ".studio-hold");
const studioDirs = [
  { from: join(root, "src/app/(studio)"), name: "studio-group" },
  { from: join(root, "src/app/studio"), name: "studio-render" },
];

function restore() {
  for (const { from, name } of studioDirs) {
    const held = join(holdDir, name);
    if (existsSync(held)) renameSync(held, from);
  }
  rmSync(holdDir, { recursive: true, force: true });
}

// שחזור במקרה שבנייה קודמת נקטעה באמצע
restore();

let status = 0;
try {
  if (mode === "public") {
    mkdirSync(holdDir);
    for (const { from, name } of studioDirs) renameSync(from, join(holdDir, name));
  }
  execSync("npx next build", {
    stdio: "inherit",
    env: { ...process.env, SITE_MODE: mode },
  });
  if (mode === "public") {
    execSync("node scripts/verify-public-build.mjs out", { stdio: "inherit" });
  }
} catch {
  status = 1;
} finally {
  restore();
}
process.exit(status);
