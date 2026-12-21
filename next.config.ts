import withBundleAnalyzer from '@next/bundle-analyzer';
import createNextIntlPlugin from 'next-intl/plugin';
import './src/libs/Env';

const withNextIntl = createNextIntlPlugin('./src/libs/i18n.ts');

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

/** @type {import('next').NextConfig} */
export default bundleAnalyzer(
  withNextIntl({
    poweredByHeader: false,
    reactStrictMode: true,
    images: {
      formats: ['image/avif', 'image/webp'],
      // Sources are content-hashed static imports or product photos that
      // rarely change, so cache optimised variants for 31 days (default 4h).
      minimumCacheTTL: 2678400,
      // The smallest image rendered is 100px wide, so 16-96 are never picked.
      imageSizes: [128, 256, 384],
    },
    serverExternalPackages: ['@electric-sql/pglite'],
  }),
);
