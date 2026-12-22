import type { BiciLloguer } from '@/lib/plataforma/esquema';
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
