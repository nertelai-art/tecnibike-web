import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['ca', 'es', 'en', 'fr'],
  defaultLocale: 'ca',
  // Els idiomes de cada pàgina ja van a les metadades (src/lib/seo.ts), amb el domini bo.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
