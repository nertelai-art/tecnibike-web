import { getTranslations } from 'next-intl/server';
import { fitxerGpx, rutes } from '@/content/rutes';
import { gpx } from '@/lib/gpx';
import { adreca } from '@/lib/seo';

// El GPX de cada ruta (/gpx/tecnibike-gavarres.gpx). Surt del mateix traçat que el mapa i es fa en compilar.
// Un de sol per a tots els idiomes, amb els noms en català: els noms de lloc són els mateixos.

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return rutes.map((r) => ({ fitxer: fitxerGpx(r.id) }));
}

export async function GET(_peticio: Request, { params }: { params: Promise<{ fitxer: string }> }) {
  const { fitxer } = await params;
  const ruta = rutes.find((r) => fitxerGpx(r.id) === fitxer);
  if (!ruta) return new Response(null, { status: 404 });
  const t = await getTranslations({ locale: 'ca', namespace: 'rutes' });
  const cos = gpx({ nom: `Tecnibike · ${t(`llista.${ruta.id}.nom`)}`, descripcio: t(`llista.${ruta.id}.text`), url: adreca('ca', `/rutes/${ruta.id}`), punts: ruta.punts });
  return new Response(cos, {
    headers: { 'Content-Type': 'application/gpx+xml; charset=utf-8', 'Content-Disposition': `attachment; filename="${fitxer}"` },
  });
}
