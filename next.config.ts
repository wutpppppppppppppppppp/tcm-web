import withBundleAnalyzer from '@next/bundle-analyzer';
import createNextIntlPlugin from 'next-intl/plugin';
import './src/libs/Env';

const withNextIntl = createNextIntlPlugin('./src/libs/i18n.ts');

// Preview deployments inject the Vercel Toolbar, which needs its own origins.
const toolbar = process.env.VERCEL_ENV === 'preview';

// Static pages cannot carry per-request nonces, so inline scripts (Next's
// hydration payload) are allowed by 'unsafe-inline'. Everything else is held
// to this origin, plus the Google Maps embed on the contact page.
const contentSecurityPolicy = [
  `default-src 'self'`,
  `script-src 'self' 'unsafe-inline'${toolbar ? ' https://vercel.live' : ''}`,
  `style-src 'self' 'unsafe-inline'${toolbar ? ' https://vercel.live' : ''}`,
  `img-src 'self' data: blob:${toolbar ? ' https://vercel.live https://vercel.com' : ''}`,
  `font-src 'self'${toolbar ? ' https://vercel.live https://assets.vercel.com' : ''}`,
  `connect-src 'self'${toolbar ? ' https://vercel.live wss://ws-us3.pusher.com' : ''}`,
  `frame-src https://www.google.com${toolbar ? ' https://vercel.live' : ''}`,
  `object-src 'none'`,
  `base-uri 'self'`,
  `form-action 'self'`,
  `frame-ancestors 'none'`,
  `upgrade-insecure-requests`,
].join('; ');

const securityHeaders = [
  // `next dev` needs eval and a websocket for fast refresh, so the policy is
  // only sent by production builds, which is what the e2e suite runs.
  ...(process.env.NODE_ENV === 'production'
    ? [{ key: 'Content-Security-Policy', value: contentSecurityPolicy }]
    : []),
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
];

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

/** @type {import('next').NextConfig} */
export default bundleAnalyzer(
  withNextIntl({
    poweredByHeader: false,
    reactStrictMode: true,
    async headers() {
      return [{ source: '/:path*', headers: securityHeaders }];
    },
    images: {
      formats: ['image/avif', 'image/webp'],
      // Sources are content-hashed static imports or product photos that
      // rarely change, so cache optimised variants for 31 days (default 4h).
      minimumCacheTTL: 2678400,
      // The smallest image rendered is 100px wide, so 16-96 are never picked.
      imageSizes: [128, 256, 384],
    },
  }),
);
