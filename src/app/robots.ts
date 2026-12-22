import type { MetadataRoute } from 'next';
import { URL_WEB } from '@/lib/seo';

// Hi entra tothom, també els bots dels assistents d'IA. Les pàgines que no han de sortir (el pagament,
// els crèdits) ho diuen elles amb `noindex`: si es tanquessin aquí, Google no ho podria llegir.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${URL_WEB}/sitemap.xml` };
}
