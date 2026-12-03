import { getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';
import { routing } from '@/i18n/routing';

export async function generateMetadata() {
  const t = await getTranslations({
    locale: routing.defaultLocale,
    namespace: 'Home',
  });

  return { title: t('tabTitle') };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={routing.defaultLocale}>
      <body>{children}</body>
    </html>
  );
}
