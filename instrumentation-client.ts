// This file configures the initialization of Sentry on the client.
// The config you add here will be used whenever a user loads a page in their browser.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from '@sentry/nextjs';

Sentry.init({
  // Sentry DSN
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  // Add optional integrations for additional features
  integrations: [
    // Forwards browser events to the local Spotlight sidecar (`npm run dev:spotlight`).
    ...(process.env.NODE_ENV === 'development' ? [Sentry.spotlightBrowserIntegration()] : []),
  ],

  // Trace every navigation while developing, a sample of them in production.
  tracesSampleRate: process.env.NODE_ENV === 'development' ? 1 : 0.1,

  // Define how likely Replay events are sampled.
  // This sets the sample rate to be 10%. You may want this to be 100% while
  // in development and sample at a lower rate in production
  replaysSessionSampleRate: 0.1,

  // Define how likely Replay events are sampled when an error occurs.
  replaysOnErrorSampleRate: 1.0,

  // Setting this option to true will print useful information to the console while you're setting up Sentry.
  debug: false,
});

// Session Replay is most of the SDK's weight. Bundling it put it on every
// page's critical path, so it is fetched from Sentry's CDN once the page has
// loaded instead. The sample rates above still apply once it is added.
if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
  const addReplay = () => {
    Sentry.lazyLoadIntegration('replayIntegration')
      .then(replayIntegration => Sentry.addIntegration(replayIntegration({
        maskAllText: true,
        blockAllMedia: true,
      })))
      // A blocked CDN request only costs us replays, not error reporting.
      .catch(() => {});
  };

  if (document.readyState === 'complete') {
    addReplay();
  } else {
    window.addEventListener('load', addReplay, { once: true });
  }
}

// Instruments App Router navigations so client-side route changes are traced.
// Required from v9 onwards; without it, navigation spans are missing.
export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
