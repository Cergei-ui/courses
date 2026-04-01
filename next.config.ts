import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  reactStrictMode: false,
  env: {
    NEXT_TELEMETRY_DISABLED: "1",
  },
  devIndicators: false,
};

export default nextConfig;
