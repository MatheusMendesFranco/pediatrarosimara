import type { NextConfig } from "next";
import site from "./config/site.json";
import { securityHeaders } from "./lib/http-policy.mjs";

const nextConfig: NextConfig = {
  // Native Next.js output. Hostinger's Next.js preset runs this with next start.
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
