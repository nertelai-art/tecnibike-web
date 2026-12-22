import { describe, expect, it } from 'vitest';
import { REDIRECCIONS_WEB_ANTIGA } from './adreces-antigues';
import { enllacCreditNertel } from './credit-nertel';

// Quan tecnibike.es passa a aquesta web, les pàgines de la web antiga (WordPress, en castellà) que surten
// a Google han de portar a la seva equivalent, no a un 404.
describe('adreces de la web antiga', () => {
  const desti = (font: string) => REDIRECCIONS_WEB_ANTIGA.find((r) => r.source === font)?.destination;

  it('cada pàgina de la web antiga porta a la seva equivalent en castellà', () => {
    expect(desti('/nosotros')).toBe('/es');
    expect(desti('/contacto')).toBe('/es#visita');
    expect(desti('/alquiler-de-bicis')).toBe('/es/lloguer');
    expect(desti('/aviso-legal')).toBe('/es/avis-legal');
    expect(desti('/politica-de-privacidad')).toBe('/es/privacitat');
    expect(desti('/politica-de-cookies')).toBe('/es/galetes');
  });

  it('són permanents, perquè Google passi les pàgines a les noves', () => {
    for (const r of REDIRECCIONS_WEB_ANTIGA) expect(r.permanent).toBe(true);
  });
});

describe('la franja «Web feta per Nertel» al domini del client', () => {
  it('diu que la visita ve de tecnibike.es', () => {
    expect(new URL(enllacCreditNertel('ca')).searchParams.get('utm_source')).toBe('tecnibike.es');
  });
});
