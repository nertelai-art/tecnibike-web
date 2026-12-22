import { routing, type Locale } from '@/i18n/routing';

// Les metadades de totes les pàgines, en un sol lloc: canònica, idiomes, títol i imatge per compartir.
// Cada pàgina diu el seu camí. Abans els idiomes eren al layout i totes les pàgines internes els
// heretaven: la fitxa de Gravel deia que la seva traducció era la portada (22-12-2026).

/**
 * El domini bo. Les canòniques hi apunten encara que la pàgina se serveixi des de vercel.app, perquè
 * els cercadors només en guardin una. `URL_WEB` el canvia, si mai cal.
 */
export const URL_WEB = (process.env.URL_WEB || 'https://www.tecnibike.es').replace(/\/+$/, '');

/** La imatge per compartir quan la pàgina no en té cap de pròpia (1200 × 630). */
export const IMATGE_COMPARTIR = '/img/compartir/tecnibike.jpg';

const LOCALE_OG: Record<Locale, string> = { ca: 'ca_ES', es: 'es_ES', en: 'en_GB', fr: 'fr_FR' };

export function idioma(locale: string): Locale {
  return (routing.locales as readonly string[]).includes(locale) ? (locale as Locale) : routing.defaultLocale;
}

/** L'adreça sencera d'una pàgina en un idioma. `cami` és sense l'idioma: `/venda`, o buit per a la portada. */
export function adreca(locale: Locale, cami = ''): string {
  return `${URL_WEB}/${locale}${cami}`;
}

/**
 * Les versions de la pàgina en cada idioma. L'`x-default` és l'adreça sense idioma, que porta cadascú
 * al seu.
 */
export function idiomes(cami = ''): Record<string, string> {
  return {
    ...Object.fromEntries(routing.locales.map((l) => [l, adreca(l, cami)])),
    'x-default': `${URL_WEB}${cami || '/'}`,
  };
}

/** Una descripció d'uns 160 caràcters com a molt, tallada per una paraula sencera. */
export function retalla(text: string, maxim = 160): string {
  const net = text.replace(/\s+/g, ' ').trim();
  if (net.length <= maxim) return net;
  const tros = net.slice(0, maxim - 1);
  return `${tros.slice(0, Math.max(tros.lastIndexOf(' '), 1)).replace(/[\s,;:.·–-]+$/, '')}…`;
}

type Pagina = {
  locale: string;
  /** El camí sense l'idioma: `/lloguer/gravel`. Buit, la portada. */
  cami?: string;
  titol: string;
  descripcio: string;
  /** La imatge per compartir: una adreça sencera o un camí de `public/`. */
  imatge?: string | undefined;
};

export function metadades({ locale, cami = '', titol, descripcio, imatge }: Pagina) {
  const l = idioma(locale);
  const url = adreca(l, cami);
  const description = retalla(descripcio);
  const images = [imatge ? { url: imatge } : { url: IMATGE_COMPARTIR, width: 1200, height: 630 }];
  return {
    title: titol,
    description,
    alternates: { canonical: url, languages: idiomes(cami) },
    openGraph: {
      type: 'website' as const,
      siteName: 'Tecnibike Costa Brava',
      title: titol,
      description,
      url,
      locale: LOCALE_OG[l],
      alternateLocale: routing.locales.filter((x) => x !== l).map((x) => LOCALE_OG[x]),
      images,
    },
    twitter: { card: 'summary_large_image' as const, title: titol, description, images: images.map((i) => i.url) },
  };
}
