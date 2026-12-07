import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import data from '@/data/ethnographic-interpretation.json';
import { Link, routing, type Locale } from '@/i18n/routing';
import { ethnographicPath, ethnographicInterpretationPath } from '@/i18n/guide-paths';

type Props = { params: Promise<{ locale: Locale }> };
const origin = 'https://www.castleofkruja.com';
const imageChanges: Record<Locale, string> = {
  en: 'Resized and cropped', zh: '已缩放和裁切', sq: 'Përmasat janë ndryshuar dhe imazhi është prerë',
  de: 'Größe angepasst und zugeschnitten', fr: 'Image redimensionnée et recadrée',
  it: 'Immagine ridimensionata e ritagliata', nl: 'Verkleind en bijgesneden',
};

function getCopy(locale: Locale) {
  if (!routing.locales.includes(locale)) notFound();
  return data[locale];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = getCopy(locale);
  const url = `${origin}/${locale}${ethnographicInterpretationPath}`;
  const description = copy.blocks.find((block) => block.type === 'paragraph')?.text;
  return {
    title: copy.title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(routing.locales.map((lang) => [lang, `${origin}/${lang}${ethnographicInterpretationPath}`])),
        'x-default': `${origin}/${routing.defaultLocale}${ethnographicInterpretationPath}`,
      },
    },
    openGraph: { title: copy.title, description, url, type: 'article', images: ['/guides/ethnographic-museum.webp'] },
  };
}

function Paragraph({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]*\))/g);
  return <p>{parts.map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]*)\)$/);
    if (!match) return part;
    return <Link key={i} href={ethnographicPath} className="inline-block underline">{match[1]}</Link>;
  })}</p>;
}

export default async function InterpretationPage({ params }: Props) {
  const { locale } = await params;
  const copy = getCopy(locale);
  setRequestLocale(locale);
  return <>
    <Header interior />
    <main className="section-padding pt-24">
      <article className="mx-auto max-w-4xl space-y-8">
        <header><h1 className="font-display text-4xl font-semibold sm:text-5xl">{copy.title}</h1></header>
        <figure>
          <Image src="/guides/ethnographic-museum.webp" alt={copy.title} width={1200} height={800}
            className="aspect-[2/1] w-full rounded-2xl object-cover" priority />
          <figcaption className="mt-2 text-sm">
            <a className="underline" href="https://commons.wikimedia.org/wiki/File:Museum_of_Ethnographic_in_Kruja.jpg">OdettMelody / Wikimedia Commons</a>
            {' · '}<a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>{' · '}{imageChanges[locale]}
          </figcaption>
        </figure>
        {copy.blocks.map((block, i) => {
          if (block.type === 'heading') return <h2 key={i} className="font-display text-3xl font-semibold">{block.text}</h2>;
          if (block.type === 'faq') return <section key={i} className="space-y-3"><h3 className="text-xl font-semibold">{block.title}</h3><Paragraph text={block.text} /></section>;
          return <Paragraph key={i} text={block.text} />;
        })}
      </article>
    </main>
    <Footer />
  </>;
}
