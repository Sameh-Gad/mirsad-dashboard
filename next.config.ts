import type { NextConfig } from "next";

/**
 * Mirsad is a front-end only dashboard, so it ships as a fully static export:
 * `npm run build` writes plain HTML/CSS/JS to `out/`, which you can host on
 * Vercel, Netlify, Cloudflare Pages, GitHub Pages, or plain shared hosting.
 *
 * Hosting under a sub-path (e.g. https://user.github.io/mirsad-dashboard/)?
 * Build with NEXT_PUBLIC_BASE_PATH=/mirsad-dashboard
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  basePath,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
