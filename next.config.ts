import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
    dangerouslyAllowLocalIP: true,
  },

  experimental: {
    agentUpgrade: "security",
  },

  devIndicators: false,

  turbopack: {
    root: process.cwd(),
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "fonderdigital.com" }],
        destination: "https://www.fonderdigital.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

