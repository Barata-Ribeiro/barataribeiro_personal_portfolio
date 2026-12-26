import type { NextConfig } from 'next';

const allowedDevOrigins = process.env.ALLOWED_DEV_ORIGINS?.split(',') ?? [];

const nextConfig: NextConfig = {
    reactStrictMode: true,
    skipTrailingSlashRedirect: true,
    cacheComponents: true,
    partialPrefetching: true,
    allowedDevOrigins,
    images: {
        minimumCacheTTL: 31536000,
        qualities: [25, 50, 75, 100],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**',
            },
        ],
    },
    serverExternalPackages: ['postcss', 'sharp'],
    turbopack: {
        rules: {
            '*.css': {
                loaders: ['@tailwindcss/turbopack'],
                as: '*.css',
            },
        },
        resolveAlias: {
            underscore: 'lodash',
        },
        resolveExtensions: ['.mdx', '.tsx', '.ts', '.jsx', '.js', '.mjs', '.json'],
    },
    reactCompiler: true,
    compiler: { removeConsole: true },
    experimental: {
        agentFeedback: true,

        optimizePackageImports: ['radix-ui', 'clsx', 'tailwindcss'],
    },
};

export default nextConfig;
