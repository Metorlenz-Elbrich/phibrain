import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/constants';

const STATIC_ROUTES = ['/', '/about', '/services', '/portfolio', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return STATIC_ROUTES.map((path) => ({
    url: new URL(path, SITE.url).toString(),
    lastModified: now,
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : 0.7,
  }));
}
