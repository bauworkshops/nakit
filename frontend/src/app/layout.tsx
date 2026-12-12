import type { Metadata } from 'next';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { InquiryShell } from '@/components/inquiry-shell';
import './globals.scss';

// Text constants
const SITE_TITLE = 'Bau designs - Product Catalog';
const SITE_DESCRIPTION = 'Jewelry Catalog';
const SITE_LANG = 'en';

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={SITE_LANG}>
      <body>
        <LanguageProvider>
          <InquiryShell>{children}</InquiryShell>
        </LanguageProvider>
      </body>
    </html>
  );
}

