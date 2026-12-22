import { CATEGORIES_EQUIPAMENT } from '@/content/equipament';
import { FITXES_MARQUES } from '@/content/fitxes-marques';
import { rutes } from '@/content/rutes';
import { routing } from '@/i18n/routing';
import type { BiciLloguer, BiciVenda } from '@/lib/plataforma/esquema';
import { adreca, idiomes } from './seo';

/** Els camins (sense idioma) de totes les pàgines que han de sortir als cercadors. */
export function camins(flota: readonly Pick<BiciLloguer, 'id'>[], venda: readonly Pick<BiciVenda, 'id' | 'ficticia'>[]): string[] {
  return [
    '',
    '/lloguer',
    ...flota.map((b) => `/lloguer/${b.id}`),
    '/taller',
    ...rutes.map((r) => `/rutes/${r.id}`),
    '/venda',
    ...venda.filter((b) => !b.ficticia).map((b) => `/venda/${b.id}`),
    ...CATEGORIES_EQUIPAMENT.map((c) => `/botiga/${c}`),
    ...FITXES_MARQUES.map((f) => `/marques/${f.slug}`),
    '/avis-legal',
    '/privacitat',
    '/galetes',
  ];
}

/**
 * El sitemap: cada pàgina en cada idioma, amb les seves traduccions. Sense `lastmod`: la web no sap quan
 * ha canviat un text o un preu, i una data falsa fa que Google deixi de fer-ne cas.
 */
export function mapaWeb(...dades: Parameters<typeof camins>): { url: string; alternates: { languages: Record<string, string> } }[] {
  return camins(...dades).flatMap((cami) => routing.locales.map((l) => ({ url: adreca(l, cami), alternates: { languages: idiomes(cami) } })));
}
