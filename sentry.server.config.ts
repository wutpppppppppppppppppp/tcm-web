import * as Sentry from '@sentry/nextjs';

Sentry.init({
  // Sentry DSN
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  // Enable Spotlight in development
  spotlight: process.env.NODE_ENV === 'development',

  // Trace every request while developing, a sample of them in production.
  tracesSampleRate: process.env.NODE_ENV === 'development' ? 1 : 0.1,

  // Setting this option to true will print useful information to the console while you're setting up Sentry.
  debug: false,
});
