import type { NextConfig } from "next";

// Flask backend (munshi-box/app.py). Browser calls /api/* on this site; Next proxies them,
// so there is no CORS and the mic/camera work on http://localhost:3000.
const BACKEND = process.env.MUNSHI_API ?? "http://localhost:5000";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  experimental: {
    proxyTimeout: 120_000,            // document OCR + Claude can take 20-40 s
    proxyClientMaxBodySize: "20mb",   // camera photos
  },
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${BACKEND}/api/:path*` }];
  },
};

export default nextConfig;
