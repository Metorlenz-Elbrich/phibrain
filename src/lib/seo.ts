import type { Metadata } from 'next';
import { SITE } from './constants';

interface PageSeoOptions {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}

/**
 * Build a Metadata object for a route. Centralised so we keep OG/Twitter
 * cards, canonical URLs, and titles consistent across every page.
 */
export function buildMetadata({
  title,
  description,
  path = '/',
  image = '/og.svg',
}: PageSeoOptions = {}): Metadata {
  const fullTitle = title ? `${title} — ${SITE.name}` : `${SITE.name} — ${SITE.tagline}`;
  const desc = description ?? SITE.description;
  const url = new URL(path, SITE.url).toString();
  const ogImage = new URL(image, SITE.url).toString();

  return {
    title: fullTitle,
    description: desc,
    metadataBase: new URL(SITE.url),
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: desc,
      url,
      siteName: SITE.name,
      images: [{ url: ogImage, width: 1200, height: 630, alt: SITE.name }],
      type: 'website',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: desc,
      images: [ogImage],
      creator: '@phibrain',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
    },
    icons: {
      icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    },
    manifest: '/site.webmanifest',
    applicationName: SITE.name,
    authors: [{ name: SITE.name }],
    creator: SITE.name,
    publisher: SITE.name,
  };
}
