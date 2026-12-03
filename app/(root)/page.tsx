import Link from 'next/link';
import { routing } from '@/i18n/routing';

export default function RootPage() {
  const defaultPath = `/${routing.defaultLocale}/`;

  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${defaultPath}`} />
      <main>
        <Link href={defaultPath}>Gothic Genesis</Link>
      </main>
    </>
  );
}
