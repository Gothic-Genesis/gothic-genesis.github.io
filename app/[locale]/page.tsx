import Image from 'next/image';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buttonVariants } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import styles from './home.module.css';
import { ScreenshotsGallery } from './screenshots-gallery';

const scenes = [
  { id: 'torchlight', src: '/gallery/genesis-01.webp' },
  { id: 'forest', src: '/gallery/genesis-02.webp' },
  { id: 'chamber', src: '/gallery/genesis-03.webp' },
] as const;
const languageNames = { pl: 'Polski', en: 'English' };

export async function generateMetadata({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Home' });

  return { title: t('tabTitle'), description: t('description') };
}

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations('Home');

  return (
    <div className={styles.site}>
      <a className={styles.skipLink} href="#content">
        {t('skip')}
      </a>
      <main id="content" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="hero-title">
          <Image
            src="/vom-landscape-bg.jpeg"
            alt=""
            fill
            preload
            sizes="100vw"
            className={styles.heroBackground}
          />
          <div className={styles.container}>
            <h1 className={styles.heroTitle} id="hero-title">
              <span className="sr-only">{t('title')}</span>
              <Image
                src="/genesis-logo.png"
                alt=""
                width={1024}
                height={256}
                preload
                className={styles.heroLogo}
              />
            </h1>
            <p className={styles.heroDescription}>{t('description')}</p>
          </div>
        </section>

        <div className={styles.copyColumn}>
          <section
            className={styles.section}
            id="about"
            aria-labelledby="about-title"
          >
            <h2 id="about-title" className="sr-only">
              {t('about.title')}
            </h2>
            <blockquote>
              <p>{t('about.barrier')}</p>
            </blockquote>
            <p>
              {t.rich('about.intro', {
                strong: (text) => <strong>{text}</strong>,
              })}
            </p>
          </section>

          <section
            className={styles.section}
            id="gallery"
            aria-labelledby="gallery-title"
          >
            <h2 id="gallery-title" className="sr-only">
              {t('gallery.title')}
            </h2>
            <ScreenshotsGallery
              images={scenes.map(({ id, src }) => ({
                src,
                alt: t(`gallery.${id}`),
              }))}
              labels={{
                open: t('gallery.open'),
                preview: t('gallery.preview'),
                close: t('gallery.close'),
                previous: t('gallery.previous'),
                next: t('gallery.next'),
              }}
            />
          </section>
        </div>
      </main>

      <footer className={`dark ${styles.footer}`}>
        <div className={`${styles.container} ${styles.footerInner}`}>
          <div className={styles.footerBrand}>
            <span className={styles.brandMark} aria-hidden="true" />
            <div>
              <p>{t('title')}</p>
              <p className={styles.copyright}>© 2026</p>
            </div>
          </div>
          <ButtonGroup aria-label={t('language')}>
            {routing.locales.map((language) => (
              <Link
                key={language}
                href="/"
                locale={language}
                lang={language}
                aria-label={languageNames[language]}
                aria-current={language === locale ? 'page' : undefined}
                data-slot="button"
                className={buttonVariants({
                  size: 'sm',
                  variant: language === locale ? 'secondary' : 'ghost',
                })}
              >
                {language.toUpperCase()}
              </Link>
            ))}
          </ButtonGroup>
        </div>
      </footer>
    </div>
  );
}
