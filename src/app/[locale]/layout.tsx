import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default;
  const baseUrl = 'https://www.castleofkruja.com';

  const selfUrl = `${baseUrl}/${locale}`;
  const ogImageUrl = `${baseUrl}/gallery/castle-of-kruja%20(1).jpg`;
  const ogImageAlt = messages.interface.heroAlt;

  return {
    metadataBase: new URL(baseUrl),
    title: messages.meta.title,
    description: messages.meta.description,
    alternates: {
      canonical: selfUrl,
      languages: {
        'zh': `${baseUrl}/zh`,
        'en': `${baseUrl}/en`,
        'sq': `${baseUrl}/sq`,
        'de': `${baseUrl}/de`,
        'fr': `${baseUrl}/fr`,
        'it': `${baseUrl}/it`,
        'nl': `${baseUrl}/nl`,
        'x-default': `${baseUrl}/${routing.defaultLocale}`,
      },
    },
    openGraph: {
      title: messages.meta.title,
      description: messages.meta.description,
      siteName: messages.footer.brandName,
      locale: locale === 'zh' ? 'zh_CN' : locale === 'sq' ? 'sq_AL' : locale === 'de' ? 'de_DE' : locale === 'fr' ? 'fr_FR' : locale === 'it' ? 'it_IT' : locale === 'nl' ? 'nl_NL' : 'en_US',
      type: 'website',
      url: selfUrl,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 800,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: messages.meta.title,
      description: messages.meta.description,
      images: [ogImageUrl],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const baseUrl = 'https://www.castleofkruja.com';

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  const heroImageUrl = `${baseUrl}/gallery/castle-of-kruja%20(1).jpg`;
  const mapsShareUrl = 'https://maps.app.goo.gl/z3Ak17fXyWwwntcB9';
  const govtTourismUrl = 'https://akt.gov.al';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['TouristAttraction', 'LandmarkOrHistoricalBuilding'],
    '@id': `${baseUrl}/#attraction`,
    name: 'Castle of Kruja',
    alternateName: ['Kalaja e Krujës', 'Krujë Castle', 'Castle of Kruja (Krujë)'],
    description: messages.meta.description,
    url: `${baseUrl}/${locale}`,
    image: [heroImageUrl],
    isAccessibleForFree: true,
    touristType: ['History', 'Culture', 'Architecture'],
    hasMap: mapsShareUrl,
    sameAs: [
      mapsShareUrl,
      govtTourismUrl,
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.6',
      reviewCount: '11330',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 41.507325400000006,
      longitude: 19.7944047,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Rruga Kala',
      addressLocality: 'Krujë',
      addressRegion: 'Durrës County',
      postalCode: '1500',
      addressCountry: 'AL',
    },
    containsPlace: {
      '@type': 'Museum',
      name: 'Skanderbeg Museum',
    },
  };

  return (
    <html lang={locale === 'zh' ? 'zh-CN' : locale === 'sq' ? 'sq-AL' : locale === 'de' ? 'de' : locale === 'fr' ? 'fr' : locale === 'it' ? 'it' : locale === 'nl' ? 'nl' : 'en'} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <meta name="google-adsense-account" content="ca-pub-9279583389810634" />
        <template
          dangerouslySetInnerHTML={{
            __html: '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9279583389810634" crossorigin="anonymous"></script>',
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
