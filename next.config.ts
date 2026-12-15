import type { NextConfig } from "next";

const posthogHost = process.env.POSTHOG_INGEST_HOST ?? "https://eu.i.posthog.com";
const posthogAssets = process.env.POSTHOG_ASSETS_HOST ?? "https://eu-assets.i.posthog.com";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Serve PostHog through our own domain so ad blockers don't drop funnel events.
  async rewrites() {
    return [
      { source: "/ingest/static/:path*", destination: `${posthogAssets}/static/:path*` },
      { source: "/ingest/array/:path*", destination: `${posthogAssets}/array/:path*` },
      { source: "/ingest/:path*", destination: `${posthogHost}/:path*` },
    ];
  },
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
