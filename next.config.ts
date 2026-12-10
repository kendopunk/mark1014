import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit a fully static site to ./out — no Node server needed at runtime.
  output: "export",

  // /about -> /about/index.html. Plays nicely with Firebase Hosting and Pagefind.
  trailingSlash: true,

  // NOTE: cacheComponents and partialPrefetching (create-next-app defaults in
  // Next 16) are NOT supported with `output: "export"`. Leave them off.

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
