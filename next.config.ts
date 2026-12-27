import type { NextConfig } from "next";

const pages = "about|invest|company|services|books|media|contact";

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
  // Old static-site addresses keep working.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/index", destination: "/", permanent: true },
      {
        source: `/:page(${pages}).html`,
        destination: "/:page",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
