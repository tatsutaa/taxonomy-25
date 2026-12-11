// Next.js configuration options
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/academicga",
        destination: "/academic",
        permanent: false,
      },
      {
        source: "/academicga/:path*",
        destination: "/academic/:path*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
