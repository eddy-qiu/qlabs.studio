import type { NextConfig } from "next";

// Static export, served by a Cloudflare Worker (see wrangler.jsonc).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
