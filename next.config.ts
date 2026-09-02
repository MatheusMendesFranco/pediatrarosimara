import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hostinger runs a Node.js process; Sites keeps its Cloudflare Worker build.
  ...(process.env.DEPLOY_TARGET === "hostinger" ? { output: "standalone" } : {}),
};

export default nextConfig;
