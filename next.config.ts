import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The sign-shop pages were taken down on 2026-12-20 (Rameel). Temporary redirects, so the
      // pages can come back. /grader/owner and /grader/r/<id> are not affected.
      { source: "/sign-shop-marketing", destination: "/", permanent: false },
      { source: "/compare/:slug", destination: "/", permanent: false },
      { source: "/grader", destination: "/", permanent: false },
      { source: "/fabrication", destination: "/", permanent: false },
      { source: "/fulfillment", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
