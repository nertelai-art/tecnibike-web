import { puntsDePas, rutes } from '@/content/rutes';
import { bicisVenda, flota, serveisTaller } from '@/lib/plataforma/dades-prova';
import { graf, llistaLloguer, negoci, preguntes, producteLloguer, producteVenda, rutaBici, serveiTaller } from './dades-estructurades';

describe('dades estructurades', () => {
  it('el negoci no porta cap nota: la de Google no es pot copiar aquí', () => {
    expect(JSON.stringify(negoci())).not.toMatch(/aggregateRating|ratingValue/);
    expect(negoci()).toMatchObject({ '@type': 'BikeStore', url: 'https://www.tecnibike.es/' });
  });

  it('una resposta amb asterisc (sense confirmar) no hi surt', () => {
    const p = preguntes([
      { pregunta: 'Pedals?', resposta: 'Sí.' },
      { pregunta: 'Fiança?', resposta: 'Amb targeta*.' },
    ]);
    expect(p).toMatchObject({ mainEntity: [{ name: 'Pedals?' }] });
    expect(JSON.stringify(p)).not.toContain('Fiança');
    expect(preguntes([{ pregunta: 'a', resposta: 'b*' }])).toBeNull();
  });

  it('una bici de lloguer porta el preu mínim per dia i diu que és de lloguer', () => {
    const btt = flota.find((b) => b.id === 'btt')!;
    expect(producteLloguer(btt, 'ca', 'BTT', 'd')).toMatchObject({
      offers: { price: '21.00', priceCurrency: 'EUR', businessFunction: expect.stringContaining('LeaseOut'), priceSpecification: { unitCode: 'DAY' } },
    });
  });

  it('una bici de mostra no és cap producte', () => {
    expect(bicisVenda.length).toBeGreaterThan(0);
    for (const b of bicisVenda) expect(producteVenda(b, 'ca')).toBeNull();
    expect(producteVenda({ ...bicisVenda[0]!, ficticia: false, preu: 245000, preuBase: 'exacte' }, 'ca')).toMatchObject({ offers: { price: '2450.00' } });
  });

  it('el taller només porta els preus de la botiga: ni els de mostra ni els que són a consultar', () => {
    const mostra = serveisTaller[0]!;
    const deLaBotiga = { ...mostra, ficticia: false, preu: 1500 };
    const preus = (servei: typeof mostra | undefined) =>
      JSON.stringify(serveiTaller('ca', 'Taller', 'd', [{ nom: 'Canvis', servei }])).match(/"(?:price|minPrice)":"[^"]+"/g);
    expect(preus(mostra)).toBeNull();
    expect(preus(undefined)).toBeNull();
    expect(preus({ ...deLaBotiga, preu: null, preuBase: 'consultar' })).toBeNull();
    expect(preus({ ...deLaBotiga, preuBase: 'desDe' })).toEqual(['"minPrice":"15.00"']);
    expect(preus({ ...deLaBotiga, preuBase: 'exacte' })).toEqual(['"price":"15.00"']);
  });

  it('la llista de lloguer porta cada bici amb la seva fitxa', () => {
    expect(llistaLloguer(flota, 'fr', 'Flotte')).toMatchObject({ numberOfItems: flota.length, itemListElement: expect.arrayContaining([expect.objectContaining({ url: `https://www.tecnibike.es/fr/lloguer/${flota[0]!.id}` })]) });
  });

  it('una ruta porta el recorregut i cap recomanació sense confirmar', () => {
    const node = JSON.stringify(rutaBici('ca', 'arques', 'Puig', 'd', puntsDePas(rutes.find((r) => r.id === 'arques')!)));
    expect(node).toContain('"elevation":523');
    expect(node).not.toContain('*');
  });

  it('un text del catàleg no pot tancar el script', () => {
    expect(graf([{ name: '</script><b>' }, null])).not.toContain('</script>');
  });
});
