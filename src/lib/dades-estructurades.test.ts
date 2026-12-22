import { bicisVenda, flota } from '@/lib/plataforma/dades-prova';
import { graf, negoci, preguntes, producteLloguer, producteVenda } from './dades-estructurades';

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

  it('un text del catàleg no pot tancar el script', () => {
    expect(graf([{ name: '</script><b>' }, null])).not.toContain('</script>');
  });
});
