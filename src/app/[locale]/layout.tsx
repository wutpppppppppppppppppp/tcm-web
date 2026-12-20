import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import localFont from 'next/font/local';
import { notFound } from 'next/navigation';
import { routing } from '@/libs/i18nNavigation';
import '@/styles/global.css';

export const metadata: Metadata = {
  title: 'ขายเคมีภัณฑ์ นำเข้าเคมีภัณฑ์ เคมีแหลมทองมาร์เกตติ้ง จำกัด',
  description: 'ขายเคมีภัณฑ์ ทัลคัม กราไฟต์ แมกนีเซียมออกไซด์ เวอร์มิคูไลท์ เบนโทไนท์ จำหน่ายเคมีภัณฑ์ พร้อมจัดส่ง',
  keywords: ['เคมีแหลมทองมาร์เกตติ้ง', 'ทัลคัม', 'กราไฟต์', 'แมกนีเซียมออกไซด์', 'เวอร์มิคูไลท์', 'เบนโทไนท์', 'ขายเคมีภัณฑ์', 'ขายเคมี', 'นำเข้าเคมีภัณฑ์', 'นำเข้าเคมี', 'ซื้อเคมี', 'ซื้อเคมีภัณฑ์'],
  robots: 'index, follow',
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
  alternates: { canonical: 'https://thaichemicalmarketing.com', languages: { 'en-US': 'https://www.thaichemicalmarketing.com/en', 'th-TH': 'https://thaichemicalmarketing.com' } },
  // how it looks when shared on social media
  openGraph: {
    title: 'ขายเคมีภัณฑ์ นำเข้าเคมีภัณฑ์ | เคมีแหลมทองมาร์เกตติ้ง จำกัด',
    description: 'ขายเคมีภัณฑ์ ทัลคัม กราไฟต์ แมกนีเซียมออกไซด์ เวอร์มิคูไลท์ เบนโทไนท์ พร้อมจัดส่งทั่วประเทศ',
    url: 'https://thaichemicalmarketing.com',
    siteName: 'เคมีแหลมทองมาร์เกตติ้ง จำหน่ายเคมีภัณฑ์',
    type: 'website',
    images: [
      {
        url: 'https://thaichemicalmarketing.com/assets/og-image.jpg', // wait for the image to be uploaded
        width: 1200,
        height: 630,
        alt: 'ขายเคมีภัณฑ์ - เคมีแหลมทองมาร์เกตติ้ง',
      },
    ],
  },

  metadataBase: new URL('https://thaichemicalmarketing.com'),
};

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}
export const viewport: Viewport = {
  themeColor: 'black',
  width: 'device-width',
  initialScale: 1,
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

  // Using internationalization in Client Components
  const messages = await getMessages();

  // The `suppressHydrationWarning` attribute in <body> is used to prevent hydration errors caused by Sentry Overlay,
  // which dynamically adds a `style` attribute to the body tag.

  return (
    <html lang={locale} title="ขายเคมีภัณฑ์ นำเข้าเคมีภัณฑ์ เคมีแหลมทองมาร์เกตติ้ง จำกัด | Thai Chemical Marketing Co., Ltd." className={anuphan.variable}>
      <body suppressHydrationWarning>
        <NextIntlClientProvider
          locale={locale}
          messages={messages}
        >
          {props.children}
        </NextIntlClientProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
