import { unstable_cache } from 'next/cache';
import { db } from '@/lib/db';
import { defaultSiteConfig, mergeSiteConfig } from '@/lib/siteConfig';

const fetchCachedSiteConfig = unstable_cache(
  async () => {
    try {
      const record = await db.siteSetting.findUnique({
        where: { id: 'default' },
        select: { data: true },
      });
      return mergeSiteConfig(record?.data || {});
    } catch (error) {
      console.error('Failed to load site settings from DB, using defaults:', error);
      return defaultSiteConfig;
    }
  },
  ['site-settings'],
  { revalidate: 3600, tags: ['site-settings'] }
);

export async function getSiteConfig() {
  return fetchCachedSiteConfig();
}
