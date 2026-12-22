import type { BiciLloguer } from '@/lib/plataforma/esquema';
import { distancia, perfil } from '@/lib/perfil';
import dades from './rutes.json';

// Rutes proposades des de la botiga. El traçat, la distància i el desnivell són reals: els calcula
// BRouter sobre OpenStreetMap (scripts/rutes.mjs). El que encara cal que Tecnibike validi és
// la tria de les rutes i la bici que hi recomanem.

export type IdRuta = 'gavarres' | 'fitor' | 'arques';

/** Punt del traçat: [longitud, latitud, alçada en metres]. */
export type Punt = [number, number, number];

/** Com ha de ser la bici d'una ruta. `nom`: si n'hi ha més d'una, la que s'hi assembli pel nom. */
type CriteriBici = Pick<BiciLloguer, 'categoria' | 'electrica'> & { nom?: RegExp };

export type Ruta = {
  id: IdRuta;
  perfil: string;
  metres: number;
  desnivell: number;
  punts: Punt[];
  /** Quina bici hi recomanem. No és l'id d'un model: els ids els posa la plataforma (`bicisPerRuta`). */
  bici: CriteriBici;
  /** Color del traçat al mapa. */
  color: string;
};

const EXTRES: Record<IdRuta, Pick<Ruta, 'bici' | 'color'>> = {
  gavarres: { bici: { categoria: 'carretera', electrica: false }, color: '#3d5f9e' },
  fitor: { bici: { categoria: 'gravel', electrica: false }, color: '#f85a00' },
  arques: { bici: { categoria: 'muntanya', electrica: true, nom: /full|dob|double/i }, color: '#1f7a4d' },
};

export const rutes: Ruta[] = (dades as Omit<Ruta, 'bici' | 'color'>[]).map((ruta) => ({ ...ruta, ...EXTRES[ruta.id] }));

/** La botiga, punt de sortida de les rutes: [longitud, latitud]. */
export const BOTIGA: [number, number] = [3.1084, 41.8501];

/** El nom del fitxer GPX d'una ruta; es baixa de `/gpx/<fitxer>`. */
export const fitxerGpx = (id: IdRuta) => `tecnibike-${id}.gpx`;

/** Els pobles i cims per on passa cada ruta, per ordre: els mateixos punts de pas que scripts/rutes.mjs. */
const PASSOS: Record<IdRuta, [nom: string, lon: number, lat: number][]> = {
  gavarres: [
    ['Calonge', 3.0748, 41.8622],
    ['Romanyà de la Selva', 2.9845, 41.8532],
    ["Santa Cristina d'Aro", 2.9975, 41.814],
    ["Castell d'Aro", 3.0311, 41.8151],
    ["Platja d'Aro", 3.0688, 41.8185],
  ],
  fitor: [
    ['Vall-llobrega', 3.1263, 41.8793],
    ['Santa Coloma de Fitor', 3.0868, 41.906],
    ['Sant Cebrià dels Alls', 3.0147, 41.8871],
    ['Calonge', 3.0748, 41.8622],
  ],
  arques: [
    ["Puig d'Arques", 2.9972, 41.8891],
    ['Sant Cebrià dels Alls', 3.0147, 41.8871],
  ],
};

export type PuntDePas = { nom: string; metres: number; alt: number; lon: number; lat: number };

/** On passa la ruta: el quilòmetre i l'alçada de cada punt de pas, llegits del traçat. */
export function puntsDePas(ruta: Pick<Ruta, 'id' | 'punts' | 'metres'>): PuntDePas[] {
  const p = perfil(ruta.punts);
  // El traçat desat és simplificat i fa una mica menys: s'escala perquè l'últim quilòmetre quadri amb el total.
  const escala = ruta.metres / (p.at(-1)?.d || 1);
  return PASSOS[ruta.id].map(([nom, lon, lat]) => {
    let i = 0;
    for (let j = 1; j < ruta.punts.length; j++) if (distancia(ruta.punts[j]!, [lon, lat, 0]) < distancia(ruta.punts[i]!, [lon, lat, 0])) i = j;
    return { nom, metres: p[i]!.d * escala, alt: p[i]!.alt, lon, lat };
  });
}

/** Si la ruta surt de la porta de la botiga. La del Puig d'Arques surt de Calonge. */
export const surtDeLaBotiga = (ruta: Pick<Ruta, 'punts'>) => distancia(ruta.punts[0]!, [...BOTIGA, 0]) < 200;

export type BiciRuta = Pick<BiciLloguer, 'id' | 'nom'>;

/**
 * La bici de la flota de cada ruta, o `null` si ara no n'hi ha cap que hi vagi bé. (Fins al 22-12-2026
 * hi havia escrits els ids de les dades de prova, i amb la flota de debò dos dels tres enllaços donaven 404.)
 */
export function bicisPerRuta(flota: readonly BiciLloguer[]): Record<IdRuta, BiciRuta | null> {
  return Object.fromEntries(
    rutes.map(({ id, bici: criteri }) => {
      const valen = flota.filter((b) => b.categoria === criteri.categoria && b.electrica === criteri.electrica);
      const triada = (criteri.nom && valen.find((b) => criteri.nom!.test(b.nom))) ?? valen[0];
      return [id, triada ? { id: triada.id, nom: triada.nom } : null];
    }),
  ) as Record<IdRuta, BiciRuta | null>;
}

/** Les rutes que recomanem fer amb una bici. */
export function rutesPerBici(bici: Pick<BiciLloguer, 'categoria' | 'electrica'>): IdRuta[] {
  return rutes.filter((r) => r.bici.categoria === bici.categoria && r.bici.electrica === bici.electrica).map((r) => r.id);
}
