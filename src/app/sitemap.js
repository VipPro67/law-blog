import { db } from '@/lib/db';
import { getSiteConfig } from '@/lib/getSiteConfig';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const siteConfig = await getSiteConfig();
  const baseUrl = siteConfig.url.replace(/\/$/, '');

  const staticRoutes = [
    { url: `${baseUrl}/`, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/posts`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  ];

  try {
    const [categories, posts] = await Promise.all([
      db.category.findMany({
        select: { slug: true, createdAt: true },
      }),
      db.post.findMany({
        where: { published: true },
        select: { slug: true, updatedAt: true },
      }),
    ]);

    const categoryRoutes = categories.map((cat) => ({
      url: `${baseUrl}/category/${cat.slug}`,
      lastModified: cat.createdAt,
      changeFrequency: 'weekly',
      priority: 0.8,
    }));

    const postRoutes = posts.map((post) => ({
      url: `${baseUrl}/post/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.7,
    }));

    return [...staticRoutes, ...categoryRoutes, ...postRoutes];
  } catch (error) {
    console.error('Failed to build sitemap:', error);
    return staticRoutes;
  }
}
