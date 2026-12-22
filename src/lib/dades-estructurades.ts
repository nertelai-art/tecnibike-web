import type { PuntDePas } from '@/content/rutes';
import type { BiciLloguer, BiciVenda, ServeiTaller } from '@/lib/plataforma/esquema';
import type { Locale } from '@/i18n/routing';
import { CORREU, INSTAGRAM, MAPS, TELEFON } from './contacte';
import { preuMinimPerDia } from './preus';
import { adreca, URL_WEB } from './seo';

// Dades estructurades (schema.org) per a cercadors i assistents: un sol JSON-LD amb `@graph` per pàgina.
// Només hi va el que és confirmat: el que a la pàgina porta un `*` (dades de mostra) aquí no surt.
// La nota de Google tampoc: Google no admet notes d'altres webs ni les d'un negoci sobre ell mateix.

type Node = Record<string, unknown>;

export const ID_NEGOCI = `${URL_WEB}/#negoci`;
const sencera = (cami: string) => (/^https?:/.test(cami) ? cami : `${URL_WEB}${cami}`);
const euros = (centims: number) => (centims / 100).toFixed(2);

const DIES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function negoci(): Node {
  return {
    '@type': 'BikeStore',
    '@id': ID_NEGOCI,
    name: 'Tecnibike Costa Brava',
    legalName: 'Tecnibike Costa Brava SL',
    url: `${URL_WEB}/`,
    logo: sencera('/img/logo/ciclista.png'),
    image: sencera('/img/botiga/interior-carretera.jpg'),
    telephone: TELEFON,
    email: CORREU,
    address: {
      '@type': 'PostalAddress',
      streetAddress: "Carrer de l'Empordà, 29",
      postalCode: '17252',
      addressLocality: 'Sant Antoni de Calonge',
      addressRegion: 'Girona',
      addressCountry: 'ES',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 41.85028, longitude: 3.10828 },
    hasMap: MAPS,
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: DIES, opens: '09:00', closes: '13:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: DIES, opens: '16:00', closes: '20:00' },
    ],
    sameAs: [INSTAGRAM],
  };
}

export function lloc(locale: Locale): Node {
  return { '@type': 'WebSite', '@id': `${URL_WEB}/#web`, url: `${URL_WEB}/`, name: 'Tecnibike Costa Brava', inLanguage: locale, publisher: { '@id': ID_NEGOCI } };
}

/** Preguntes freqüents. Una resposta amb `*` encara no l'ha confirmada el client: no s'hi posa. */
export function preguntes(items: { pregunta: string; resposta: string }[]): Node | null {
  const confirmades = items.filter((i) => !i.resposta.includes('*'));
  if (!confirmades.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: confirmades.map((i) => ({ '@type': 'Question', name: i.pregunta, acceptedAnswer: { '@type': 'Answer', text: i.resposta } })),
  };
}

/** La ruta de navegació, de la portada a la pàgina. */
export function molles(locale: Locale, passos: { nom: string; cami?: string }[]): Node {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: passos.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.nom, item: adreca(locale, p.cami ?? '') })),
  };
}

/** Una bici de lloguer, amb el preu mínim per dia (l'oferta és de lloguer, no de venda). */
export function producteLloguer(bici: BiciLloguer, locale: Locale, nom: string, descripcio: string): Node {
  const url = adreca(locale, `/lloguer/${bici.id}`);
  const preu = euros(preuMinimPerDia(bici.tarifa));
  return {
    '@type': 'Product',
    '@id': `${url}#bici`,
    name: nom,
    description: descripcio,
    image: sencera(bici.imatge),
    offers: {
      '@type': 'Offer',
      url,
      price: preu,
      priceCurrency: 'EUR',
      businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut',
      priceSpecification: { '@type': 'UnitPriceSpecification', price: preu, priceCurrency: 'EUR', unitCode: 'DAY' },
      seller: { '@id': ID_NEGOCI },
    },
  };
}

/** La flota de lloguer com a llista: cada bici, amb l'adreça de la seva fitxa (on hi ha el preu). */
export function llistaLloguer(flota: readonly Pick<BiciLloguer, 'id' | 'nom'>[], locale: Locale, nom: string): Node {
  return {
    '@type': 'ItemList',
    name: nom,
    numberOfItems: flota.length,
    itemListElement: flota.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.nom, url: adreca(locale, `/lloguer/${b.id}`) })),
  };
}

/**
 * El taller i el que s'hi fa. El preu d'un servei només hi va si és de la botiga: ni els de mostra ni els que
 * són a consultar.
 */
export function serveiTaller(locale: Locale, nom: string, descripcio: string, serveis: readonly { nom: string; servei: ServeiTaller | undefined }[]): Node {
  const url = adreca(locale, '/taller');
  return {
    '@type': 'Service',
    '@id': `${url}#taller`,
    name: nom,
    description: descripcio,
    url,
    provider: { '@id': ID_NEGOCI },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: nom,
      itemListElement: serveis.map(({ nom: n, servei }) => {
        const preu = servei && !servei.ficticia && servei.preuBase !== 'consultar' ? servei.preu : null;
        return {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: n },
          ...(preu !== null &&
            (servei!.preuBase === 'desDe'
              ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: euros(preu), priceCurrency: 'EUR' } }
              : { price: euros(preu), priceCurrency: 'EUR' })),
        };
      }),
    },
  };
}

/** Una ruta en bici: el recorregut, punt per punt. La bici que hi recomanem, sense confirmar, no hi va. */
export function rutaBici(locale: Locale, id: string, nom: string, descripcio: string, punts: readonly PuntDePas[]): Node {
  const url = adreca(locale, `/rutes/${id}`);
  return {
    '@type': 'TouristTrip',
    '@id': `${url}#ruta`,
    name: nom,
    description: descripcio,
    url,
    itinerary: {
      '@type': 'ItemList',
      itemListElement: punts.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'Place', name: p.nom, geo: { '@type': 'GeoCoordinates', latitude: p.lat, longitude: p.lon, elevation: p.alt } },
      })),
    },
  };
}

const ESTOC = { disponible: 'InStock', esgotada: 'OutOfStock', perEncarrec: 'BackOrder' } as const;

/** Una bici en venda, només si és de debò i la botiga n'ha posat el preu. */
export function producteVenda(bici: BiciVenda, locale: Locale): Node | null {
  if (bici.ficticia || bici.preu === null || bici.preuBase === 'consultar') return null;
  const url = adreca(locale, `/venda/${bici.id}`);
  return {
    '@type': 'Product',
    '@id': `${url}#bici`,
    name: [bici.marca, bici.nom].filter(Boolean).join(' '),
    ...(bici.descripcio && { description: bici.descripcio }),
    ...(bici.marca && { brand: { '@type': 'Brand', name: bici.marca } }),
    ...(bici.imatge && { image: sencera(bici.imatge) }),
    offers: {
      '@type': 'Offer',
      url,
      price: euros(bici.preu),
      priceCurrency: 'EUR',
      ...(bici.disponibilitat && { availability: `https://schema.org/${ESTOC[bici.disponibilitat]}` }),
      seller: { '@id': ID_NEGOCI },
    },
  };
}

/** El JSON que va a la pàgina, amb els `<` escapats: els textos del catàleg no poden tancar l'etiqueta. */
export function graf(nodes: (Node | null)[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) }).replace(/</g, '\\u003c');
}
