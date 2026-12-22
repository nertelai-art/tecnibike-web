import { NextRequest } from 'next/server';
import { URL_WEB } from '@/lib/seo';
import proxy from './proxy';

describe("l'arrel", () => {
  it("porta a l'idioma del visitant i diu de què depèn", () => {
    const r = proxy(new NextRequest(`${URL_WEB}/`, { headers: { 'accept-language': 'fr' } }));
    expect(r.headers.get('location')).toBe(`${URL_WEB}/fr`);
    expect(r.headers.get('vary')).toMatch(/Accept-Language, Cookie/);
  });
});
