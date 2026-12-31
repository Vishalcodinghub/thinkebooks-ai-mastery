import type { MetadataRoute } from 'next';
import { LIVE_STORE_URL } from '@/lib/ebooks';

const baseUrl = LIVE_STORE_URL.replace(/\/$/, '');

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/ebooks', '/ebooks/'],
        disallow: ['/api/', '/cart', '/checkout', '/library', '/wishlist', '/thank-you'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
