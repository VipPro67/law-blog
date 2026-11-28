import { siteConfig } from '@/lib/siteConfig';

export default function robots() {
  const baseUrl = siteConfig.url.replace(/\/$/, '');
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/login', '/api/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
