import type { MetadataRoute } from 'next';
import { siteConfig } from './site-config';

const routes = [
  '',
  '/how-it-works',
  '/faq',
  '/privacy-policy',
  '/terms',
  '/refund-policy',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.7,
  }));
}
