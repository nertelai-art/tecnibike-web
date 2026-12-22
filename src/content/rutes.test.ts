import { flota } from '@/lib/plataforma/dades-prova';
import { bicisPerRuta, rutes } from './rutes';

// Els noms i les adreces de la flota de debò (22-12-2026): no són els ids de les dades de prova.
const real = [
  ['btt', 'BTT', 'muntanya', false],
  ['e-bike-rigida', 'E-bike rígida', 'muntanya', true],
  ['e-bike-full-suspension', 'E-bike full suspension', 'muntanya', true],
  ['road-disc', 'Road disc', 'carretera', false],
  ['road-disc-di2', 'Road disc Di2', 'carretera', false],
  ['e-road', 'E-road', 'carretera', true],
  ['gravel', 'Gravel', 'gravel', false],
].map(([id, nom, categoria, electrica]) => ({ ...flota[0]!, id, nom, categoria, electrica })) as typeof flota;

describe('la bici de cada ruta', () => {
  it('és sempre una de la flota que hi ha, i del tipus que toca', () => {
    expect(bicisPerRuta(real)).toEqual({
      gavarres: { id: 'road-disc', nom: 'Road disc' },
      fitor: { id: 'gravel', nom: 'Gravel' },
      arques: { id: 'e-bike-full-suspension', nom: 'E-bike full suspension' },
    });
  });

  it('amb les dades de prova, també', () => {
    const ids = flota.map((b) => b.id);
    const bicis = bicisPerRuta(flota);
    for (const r of rutes) expect(ids).toContain(bicis[r.id]?.id);
  });

  it("sense cap bici que hi vagi bé, no n'enllaça cap", () => {
    expect(bicisPerRuta([])).toEqual({ gavarres: null, fitor: null, arques: null });
  });
});
