import type { MetadataRoute } from 'next';
import { mapaWeb } from '@/lib/mapa-web';
import { plataforma } from '@/lib/plataforma';

// Com les pàgines: una bici nova a la plataforma hi surt al cap de cinc minuts.
export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [flota, venda] = await Promise.all([plataforma.flota(), plataforma.bicisVenda()]);
  return mapaWeb(flota, venda);
}
