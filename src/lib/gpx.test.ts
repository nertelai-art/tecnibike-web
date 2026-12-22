import { generateStaticParams, GET } from '@/app/gpx/[fitxer]/route';
import { fitxerGpx, rutes } from '@/content/rutes';
import { gpx } from './gpx';

vi.mock('next-intl/server', () => ({ getTranslations: async () => (clau: string) => clau }));

describe('GPX de les rutes', () => {
  it('porta tots els punts del traçat, amb la latitud, la longitud i l’alçada al seu lloc', () => {
    const { punts } = rutes[0]!;
    const text = gpx({ nom: 'Volta', descripcio: 'd', url: 'https://x.test/', punts });
    expect(text.match(/<trkpt /g)).toHaveLength(punts.length);
    const [lon, lat, alt] = punts[0]!;
    expect(text).toContain(`<trkpt lat="${lat}" lon="${lon}"><ele>${alt}</ele></trkpt>`);
  });

  it('diu d’on surt el traçat: la llicència d’OpenStreetMap ho demana', () => {
    expect(gpx({ nom: 'a', descripcio: 'b', url: 'c', punts: [] })).toContain('<copyright author="OpenStreetMap contributors">');
  });

  it('escapa els textos perquè el fitxer sigui XML vàlid', () => {
    const text = gpx({ nom: 'Pi & <alzina>', descripcio: '"d"', url: 'https://x.test/?a=1&b=2', punts: [] });
    expect(text).toContain('Pi &amp; &lt;alzina&gt;');
    expect(text).not.toMatch(/&(?!amp;|lt;|gt;|quot;)/);
  });

  it('cada ruta té el seu fitxer, i un que no existeix és un 404', async () => {
    expect(generateStaticParams()).toEqual(rutes.map((r) => ({ fitxer: fitxerGpx(r.id) })));
    const demana = (fitxer: string) => GET(new Request('https://x.test'), { params: Promise.resolve({ fitxer }) });
    for (const r of rutes) {
      const resposta = await demana(fitxerGpx(r.id));
      expect(resposta.headers.get('content-disposition')).toContain(fitxerGpx(r.id));
      expect(await resposta.text()).toContain(`/ca/rutes/${r.id}`);
    }
    expect((await demana('altra.gpx')).status).toBe(404);
  });
});
