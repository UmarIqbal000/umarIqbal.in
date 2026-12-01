import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.umariqbal.in';
  const routes = ['', '/work/utter', '/work/clipzilla', '/work/uncertacat', '/work/carbon'];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date('2026-12-01'),
  }));
}
