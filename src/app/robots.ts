import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin',
          '/api/',
          '/appointment-confirmation',
          '/enquiry-confirmation',
          '/request-received',
          '/trial-confirmation',
          '/confirmation',
        ],
      },
    ],
    sitemap: 'https://www.nileshbarela.site/sitemap.xml',
  };
}
