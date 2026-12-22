import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { routing } from '@/i18n/routing';
import { adreca, idiomes, metadades, retalla, URL_WEB } from './seo';

const APP = join(process.cwd(), 'src/app');

function pagines(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? pagines(join(dir, e.name)) : e.name === 'page.tsx' ? [join(dir, e.name)] : [],
  );
}

describe('metadades', () => {
  const m = metadades({ locale: 'es', cami: '/lloguer/gravel', titol: 'Gravel', descripcio: 'Una bici' });

  it('la canònica és la mateixa pàgina, amb el domini bo', () => {
    expect(m.alternates?.canonical).toBe(`${URL_WEB}/es/lloguer/gravel`);
    expect(URL_WEB).toBe('https://www.tecnibike.es');
  });

  it('cada idioma apunta a la mateixa pàgina, no a la portada, amb adreces senceres', () => {
    expect(idiomes('/lloguer/gravel')).toEqual({
      ca: `${URL_WEB}/ca/lloguer/gravel`,
      es: `${URL_WEB}/es/lloguer/gravel`,
      en: `${URL_WEB}/en/lloguer/gravel`,
      fr: `${URL_WEB}/fr/lloguer/gravel`,
      'x-default': `${URL_WEB}/lloguer/gravel`,
    });
    expect(m.alternates?.languages).toEqual(idiomes('/lloguer/gravel'));
  });

  it("l'x-default de la portada és l'arrel", () => {
    expect(idiomes()['x-default']).toBe(`${URL_WEB}/`);
    expect(adreca('ca')).toBe(`${URL_WEB}/ca`);
  });

  it('els idiomes són recíprocs: totes les versions en diuen els mateixos', () => {
    const totes = routing.locales.map((locale) => metadades({ locale, cami: '/venda', titol: 't', descripcio: 'd' }).alternates?.languages);
    for (const l of totes) expect(l).toEqual(totes[0]);
  });

  it('sempre hi ha imatge per compartir', () => {
    expect(m.openGraph?.images).toHaveLength(1);
  });

  it('talla les descripcions llargues per una paraula sencera', () => {
    const curta = retalla('paraula '.repeat(40));
    expect(curta.length).toBeLessThanOrEqual(160);
    expect(curta).toMatch(/paraula…$/);
    expect(retalla('  Curta  ')).toBe('Curta');
  });
});

// Els idiomes al layout els heretaven totes les pàgines, i deien que la seva traducció era la portada.
describe('cada pàgina indexable porta les seves metadades', () => {
  it('el layout no en posa cap que les altres heretin', () => {
    expect(readFileSync(join(APP, '[locale]/layout.tsx'), 'utf8')).not.toMatch(/alternates|canonical/);
  });

  const indexables = pagines(APP)
    .map((f) => ({ fitxer: relative(APP, f).replaceAll('\\', '/'), codi: readFileSync(f, 'utf8') }))
    // Les que no s'indexen, les que només redirigeixen i la que recull les adreces que no existeixen.
    .filter(({ codi }) => !/index: false/.test(codi) && !/\n {2}redirect\(/.test(codi) && !/^ {2}notFound\(\);$/m.test(codi));

  it.each(indexables.map((p) => [p.fitxer, p.codi]))('%s', (fitxer, codi) => {
    expect(codi).toMatch(/metadades\(\{/);
    if (fitxer !== '[locale]/page.tsx') expect(codi).toMatch(/cami:/);
  });
});
