// next.config.ts
import type { NextConfig } from "next";

const repoBasePath = "/PORTFOLIO_ALEJANDRO_DEVELOPER";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: repoBasePath,
  assetPrefix: `${repoBasePath}/`,
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });

    return config;
  },
};

export default nextConfig;
