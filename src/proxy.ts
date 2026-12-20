import { createMiddleware as createArcjetMiddleware } from '@arcjet/next';
import createIntlMiddleware from 'next-intl/middleware';
import arcjet, { detectBot } from './libs/Arcjet';
import { Env } from './libs/Env';
import { routing } from './libs/i18nNavigation';

const intlMiddleware = createIntlMiddleware(routing);

// Bot protection runs here rather than in the layout: reading request headers
// during render would opt every page out of static prerendering.
const aj = arcjet.withRule(
  detectBot({
    mode: 'LIVE',
    // Block all bots except the following
    allow: [
      // See https://docs.arcjet.com/bot-protection/identifying-bots
      'CATEGORY:SEARCH_ENGINE', // Allow search engines
      'CATEGORY:PREVIEW', // Allow preview links to show OG images
      'CATEGORY:MONITOR', // Allow uptime monitoring services
    ],
  }),
);

// A denied request gets a JSON 403 (or 429) before next-intl runs.
export default Env.ARCJET_KEY ? createArcjetMiddleware(aj, intlMiddleware) : intlMiddleware;

export const config = {
  matcher: [
    '/((?!robots\\.txt|sitemap\\.xml|_next|monitoring|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
