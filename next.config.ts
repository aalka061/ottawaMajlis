import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The winter course's short address, the one to print and share. The long
  // one still works and lands here too.
  async redirects() {
    return [
      {
        source: "/programs/purification-prayer-and-fasting",
        destination: "/ramadan",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/ramadan",
        destination: "/programs/purification-prayer-and-fasting",
      },
    ];
  },
};

export default nextConfig;
