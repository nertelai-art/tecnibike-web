import robots from '@/app/robots';
import { rutes } from '@/content/rutes';
import { flota } from '@/lib/plataforma/dades-prova';
import { llms } from './llms';
import { mapaWeb } from './mapa-web';
import { URL_WEB } from './seo';

describe('sitemap, robots i llms.txt', () => {
  const mapa = mapaWeb(flota, [{ id: 'de-debo', ficticia: false }, { id: 'mostra', ficticia: true }]);
  const adreces = mapa.map((p) => p.url);

  it('hi ha cada pàgina en cada idioma, sense repetir-ne cap', () => {
    for (const l of ['ca', 'es', 'en', 'fr']) expect(adreces).toEqual(expect.arrayContaining([`${URL_WEB}/${l}`, `${URL_WEB}/${l}/lloguer/btt`, `${URL_WEB}/${l}/venda/de-debo`]));
    expect(new Set(adreces).size).toBe(adreces.length);
  });

  it('hi ha el lloguer, el taller i les rutes', () => {
    for (const l of ['ca', 'es', 'en', 'fr'])
      expect(adreces).toEqual(expect.arrayContaining([`${URL_WEB}/${l}/lloguer`, `${URL_WEB}/${l}/taller`, ...rutes.map((r) => `${URL_WEB}/${l}/rutes/${r.id}`)]));
  });

  it('les bicis de mostra no hi són', () => {
    expect(adreces.join()).not.toContain('mostra');
  });

  it('robots.txt deixa entrar tothom i diu on és el sitemap', () => {
    expect(robots()).toEqual({ rules: { userAgent: '*', allow: '/' }, sitemap: `${URL_WEB}/sitemap.xml` });
  });

  it('llms.txt porta cada bici i cap condició sense confirmar', () => {
    const text = llms(flota);
    for (const b of flota) expect(text).toContain(`/en/lloguer/${b.id}`);
    for (const cami of ['/lloguer', '/taller', ...rutes.map((r) => `/rutes/${r.id}`)]) expect(text).toContain(`${URL_WEB}/en${cami})`);
    expect(text).not.toMatch(/deposit|cancel|hotel|\*/i);
  });
});
