import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import localFont from 'next/font/local';
import { notFound } from 'next/navigation';
import { routing } from '@/libs/i18nNavigation';
import { AppConfig } from '@/utils/AppConfig';
import { getBaseUrl } from '@/utils/Helpers';
import '@/styles/global.css';

// Page titles, descriptions, canonical URLs and Open Graph cards come from
// each page through `pageMetadata`; this only holds what every page shares.
export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: AppConfig.name,
  icons: [
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '16x16',
      url: '/favicon-16x16.png',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      url: '/favicon-32x32.png',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '48x48',
      url: '/favicon-48x48.png',
    },
    {
      rel: 'icon',
      url: '/favicon.ico',
    },
    {
      rel: 'apple-touch-icon',
      sizes: '180x180',
      url: '/tcm-icon.png', // Apple devices icon
    },
  ],
};

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}
export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
  // Exposes the notch and home-indicator insets the layout keeps clear of.
  viewportFit: 'cover',
};
// Improve performance with local fonts
const anuphan = localFont({
  src: [
    {
      path: '../../../fonts/Anuphan-VariableFont_wght.woff2',
      weight: '100 700',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-anuphan',
});

export default async function RootLayout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;

  if (!routing.locales.includes(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html lang={locale} className={anuphan.variable}>
      <body>
        {/* Client components read only the locale; their copy is passed in as
            props, so the message catalogue stays off the client. */}
        <NextIntlClientProvider locale={locale} messages={null}>
          {props.children}
        </NextIntlClientProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
