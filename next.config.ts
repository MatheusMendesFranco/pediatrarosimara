import type { NextConfig } from "next";
import site from "./config/site.json";
import { securityHeaders } from "./lib/http-policy.mjs";

const nextConfig: NextConfig = {
  // Keep native .next output. The host may enable Next.js standalone through
  // its environment; build verification and npm start support both modes.
  distDir: ".next",
  poweredByHeader: false,
  compress: true,
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        ...Object.entries(securityHeaders).map(([key, value]) => ({ key, value:
          process.env.NODE_ENV === "development" && key === "Content-Security-Policy"
            ? value.replace("script-src 'self'", "script-src 'self' 'unsafe-eval'").replace("; upgrade-insecure-requests", "")
            : value,
        })),
        ...(site.publication.mode !== "public" ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
      ],
    }];
  },
};

export default nextConfig;
