import type { NextConfig } from "next";

const siteMode = process.env.SITE_MODE === "studio" ? "studio" : "public";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // פלט סטטי בלבד: מתאים ל-Cloudflare Pages ללא שרת Node.
  output: "export",
  env: { SITE_MODE: siteMode },
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
