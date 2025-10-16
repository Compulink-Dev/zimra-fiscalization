import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    authInterrupts: true,
    turbo: {
      // Exclude large directories from watching
      resolveAlias: {
        // You can add specific module aliases here if needed
      },
    },
  },
  // Add webpack configuration for better file watching
  webpack: (config, { dev, isServer }) => {
    if (dev && !isServer) {
      config.watchOptions = {
        poll: 1000, // Check for changes every second
        aggregateTimeout: 300, // Delay rebuild
        ignored: /node_modules/, // Ignore node_modules changes
      };
    }
    return config;
  },
};

export default nextConfig;