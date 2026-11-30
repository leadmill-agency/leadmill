import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The old fabrication page (removed 2026-11-14). Google still has the address.
      { source: "/fulfillment", destination: "/fabrication", permanent: true },
    ];
  },
};

export default nextConfig;
