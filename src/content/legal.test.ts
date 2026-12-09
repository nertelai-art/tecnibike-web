import { describe, expect, it } from 'vitest';
import { routing } from '@/i18n/routing';
import { GALETA_IDIOMA, SECCIONS_AVIS_LEGAL, SECCIONS_GALETES } from './legal';
import { RESPONSABLE } from './privacitat';

// L'avís legal i la política de galetes han de dir el mateix en tots els idiomes (mateixes seccions i
// llistes que el català), amb les dades que demana la LSSI i les galetes que la web posa de debò.

describe.each([
  ['avís legal', SECCIONS_AVIS_LEGAL],
  ['galetes', SECCIONS_GALETES],
] as const)('%s', (_nom, seccions) => {
  const ca = seccions.ca;

  it.each(routing.locales)('%s té les mateixes seccions i llistes que el català', (locale) => {
    expect(seccions[locale]).toHaveLength(ca.length);
    seccions[locale].forEach((seccio, i) => {
      expect(seccio.llista?.length ?? 0).toBe(ca[i]?.llista?.length ?? 0);
      expect(seccio.paragrafs?.length ?? 0).toBe(ca[i]?.paragrafs?.length ?? 0);
      expect(seccio.despres?.length ?? 0).toBe(ca[i]?.despres?.length ?? 0);
    });
  });
});

describe('avís legal', () => {
  it.each(routing.locales)('%s diu el titular, el NIF, el domicili, el correu i el telèfon (art. 10 LSSI)', (locale) => {
    const text = JSON.stringify(SECCIONS_AVIS_LEGAL[locale]);
    for (const dada of [RESPONSABLE.rao, RESPONSABLE.nif, RESPONSABLE.domicili, RESPONSABLE.correu, RESPONSABLE.telefon]) {
      expect(text).toContain(dada);
    }
  });
});

describe('política de galetes', () => {
  it.each(routing.locales)("%s anomena l'única galeta de la web i els serveis externs", (locale) => {
    const text = JSON.stringify(SECCIONS_GALETES[locale]);
    for (const dada of [GALETA_IDIOMA, 'OpenFreeMap', 'Stripe']) expect(text).toContain(dada);
  });
});
