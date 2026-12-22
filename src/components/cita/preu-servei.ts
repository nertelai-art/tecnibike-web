import type { ServeiTaller } from '@/lib/plataforma/esquema';
import { formatEuros } from '@/lib/preus';

/** El preu d'un servei del taller com l'ha posat la botiga: tancat, «des de» o a consultar. */
export function textPreuServei(
  servei: Pick<ServeiTaller, 'preu' | 'preuBase'>,
  textos: { consultar: string; desDe: (preu: string) => string },
  locale: string,
): string {
  if (servei.preu === null || servei.preuBase === 'consultar') return textos.consultar;
  const preu = formatEuros(servei.preu, locale);
  return servei.preuBase === 'desDe' ? textos.desDe(preu) : preu;
}
