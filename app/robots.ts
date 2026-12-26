import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/order/', '/cart'],
      },
    ],
    sitemap: 'https://autodelovi.sale/sitemap.xml',
  };
}
