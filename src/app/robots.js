import { getSiteConfig } from '@/lib/getSiteConfig';

export default async function robots() {
  const siteConfig = await getSiteConfig();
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
