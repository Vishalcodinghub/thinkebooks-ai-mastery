import type { MetadataRoute } from 'next';
import { EBOOKS, LIVE_STORE_URL } from '@/lib/ebooks';

const baseUrl = LIVE_STORE_URL.replace(/\/$/, '');

const SITE_LAST_MODIFIED = new Date('2026-12-30T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = SITE_LAST_MODIFIED;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/ebooks`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ];

  const ebookRoutes: MetadataRoute.Sitemap = EBOOKS.flatMap((book) => [
    {
      url: `${baseUrl}/ebooks/${book.slug}`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/ebooks/${book.slug}/sample`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]);

  return [...staticRoutes, ...ebookRoutes];
}
