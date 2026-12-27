import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: 'https://balandin-cloud.ru/',
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: 'https://balandin-cloud.ru/privacy/',
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
