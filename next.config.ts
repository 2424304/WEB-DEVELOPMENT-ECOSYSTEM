import type { NextConfig } from "next";

// WDLE_STATIC_EXPORT=1 → produce a plain static site in out/ (no server needed).
// Default remains "standalone" for normal server deployment.
const nextConfig: NextConfig = {
  ...(process.env.WDLE_STATIC_EXPORT === "1"
    ? {
        output: "export" as const,
        images: { unoptimized: true },
        trailingSlash: false,
      }
    : { output: "standalone" as const }),
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
