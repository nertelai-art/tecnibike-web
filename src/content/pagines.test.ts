import { routing } from '@/i18n/routing';
import { ORDRE_PECES } from '@/components/anatomia/anatomia-fases';
import { textPreuServei } from '@/components/cita/preu-servei';
import { PAGINA_LLOGUER } from './pagina-lloguer';
import { PAGINA_TALLER, preguntesTaller } from './pagina-taller';
import { ETIQUETES_RUTA, PAGINES_RUTES } from './pagines-rutes';
import { puntsDePas, rutes, surtDeLaBotiga } from './rutes';

/** Tots els textos d'un objecte, amb les funcions cridades amb valors de prova. */
function textos(valor: unknown): string[] {
  if (typeof valor === 'string') return [valor];
  if (typeof valor === 'function') return [String(valor('9 €', '9 €'))];
  return typeof valor === 'object' && valor !== null ? Object.values(valor).flatMap(textos) : [];
}

describe.each(routing.locales)('textos de les pàgines noves (%s)', (l) => {
  const pagines = { taller: PAGINA_TALLER[l], lloguer: PAGINA_LLOGUER[l], etiquetes: ETIQUETES_RUTA[l], rutes: rutes.map((r) => PAGINES_RUTES[r.id][l]) };

  it('no en falta cap i cap no porta fletxes', () => {
    const tots = textos(pagines);
    expect(tots.length).toBeGreaterThan(80);
    for (const text of tots) {
      expect(text.trim()).not.toBe('');
      expect(text).not.toMatch(/[→←↗›»]\s*$/);
    }
  });

  it('els títols caben al resultat de Google', () => {
    const titols = [PAGINA_TALLER[l].metaTitol, PAGINA_LLOGUER[l].metaTitol, ...rutes.map((r) => PAGINES_RUTES[r.id][l].metaTitol('34,5'))];
    for (const titol of titols) expect(titol.length).toBeLessThanOrEqual(75);
    expect(new Set(titols).size).toBe(titols.length);
  });

  // El client no ha confirmat el pressupost previ, l'avís per WhatsApp ni les rutes: sempre amb `*`.
  it('el que no és confirmat porta asterisc, i la pàgina té la nota', () => {
    for (const text of textos(PAGINA_TALLER[l])) if (/whatsapp|pressupost|presupuesto|\bquote\b|devis/i.test(text)) expect(text).toContain('*');
    expect(ETIQUETES_RUTA[l].bici).toContain('*');
    for (const nota of [PAGINA_TALLER[l].nota, PAGINA_LLOGUER[l].nota, ETIQUETES_RUTA[l].nota]) expect(nota).toMatch(/^\* /);
  });

  // A 22-12-2026 la botiga no tenia cap preu del taller a la plataforma, i la pàgina deia que hi eren.
  it('sense preus del taller, cap resposta diu que n’hi ha', () => {
    const promet = /preus que|precios que|prices the|prix publiés/;
    expect(textos(preguntesTaller(l, true)).join(' ')).toMatch(promet);
    expect(textos(preguntesTaller(l, false)).join(' ')).not.toMatch(promet);
    expect(PAGINA_TALLER[l].metaDescripcio).not.toMatch(/preus|precios|price|tarif/i);
  });

  it('cada peça del taller té text', () => {
    for (const peca of ORDRE_PECES) expect(PAGINA_TALLER[l].peces[peca]).toBeTruthy();
  });
});

describe('el recorregut de les rutes', () => {
  const pas = (id: string, nom: string) => puntsDePas(rutes.find((r) => r.id === id)!).find((p) => p.nom === nom)!;

  it('els punts de pas van per ordre, dins de la ruta', () => {
    for (const r of rutes) {
      const metres = puntsDePas(r).map((p) => p.metres);
      expect(metres).toEqual([...metres].sort((a, b) => a - b));
      expect(metres[0]).toBeGreaterThan(0);
      expect(metres.at(-1)).toBeLessThan(r.metres);
    }
  });

  // Si les rutes es tornen a calcular (scripts/rutes.mjs), els textos de pagines-rutes.ts s'han de repassar.
  it('els textos quadren amb el traçat', () => {
    const calonge = pas('gavarres', 'Calonge');
    const romanya = pas('gavarres', 'Romanyà de la Selva');
    expect(romanya.alt).toBeCloseTo(325, -1);
    expect((romanya.metres - calonge.metres) / 1000).toBeCloseTo(10.5, 0);
    expect(((romanya.alt - calonge.alt) / (romanya.metres - calonge.metres)) * 100).toBeCloseTo(3, 0);
    expect(calonge.metres / 1000).toBeCloseTo(4, 0);
    expect(pas('fitor', 'Sant Cebrià dels Alls').alt).toBeCloseTo(400, -1);
    const cim = pas('arques', "Puig d'Arques");
    expect(cim.alt).toBeGreaterThan(500);
    expect(cim.metres / 1000).toBeGreaterThan(9.5);
    const perLlargada = [...rutes].sort((a, b) => a.metres - b.metres).map((r) => r.id);
    expect(perLlargada).toEqual(['arques', 'gavarres', 'fitor']);
    expect(Math.max(...rutes.map((r) => r.desnivell))).toBe(rutes.find((r) => r.id === 'fitor')!.desnivell);
  });

  it('la del Puig d’Arques surt de Calonge, no de la botiga', () => {
    expect(rutes.filter(surtDeLaBotiga).map((r) => r.id)).toEqual(['gavarres', 'fitor']);
  });
});

describe('el preu d’un servei del taller', () => {
  const textosPreu = { consultar: 'A consultar', desDe: (preu: string) => `des de ${preu}` };
  it('és el de la botiga, o a consultar si no n’hi ha', () => {
    expect(textPreuServei({ preu: 1500, preuBase: 'exacte' }, textosPreu, 'ca')).toMatch(/^15\s€$/);
    expect(textPreuServei({ preu: 1500, preuBase: 'desDe' }, textosPreu, 'ca')).toMatch(/^des de 15\s€$/);
    expect(textPreuServei({ preu: null, preuBase: 'consultar' }, textosPreu, 'ca')).toBe('A consultar');
    expect(textPreuServei({ preu: null, preuBase: 'desDe' }, textosPreu, 'ca')).toBe('A consultar');
  });
});
