'use client';

// Mapa d'una o més rutes (MapLibre GL + teselles d'OpenFreeMap, sense clau), amb una de ressaltada i la
// botiga marcada. El fan servir la secció de rutes de la portada i la pàgina de cada ruta. La llibreria
// (~250 kB) es carrega en diferit quan el mapa és a prop de la pantalla.

import 'maplibre-gl/dist/maplibre-gl.css';
import type { GeoJSONSource, Map as MapaLibre } from 'maplibre-gl';
import { useEffect, useRef, useState } from 'react';
import type { Ruta } from '@/content/rutes';
import { useNearViewport, useReducedMotion } from '@/lib/scroll-scene';
import styles from './MapaRutes.module.css';

const ESTIL = 'https://tiles.openfreemap.org/styles/liberty';
/** Còpia del worker servida des de public/ (scripts/copia-maplibre-worker.mjs). */
const WORKER = `/vendor/maplibre-gl-worker-${process.env.NEXT_PUBLIC_MAPLIBRE_VERSION}.mjs`;

export type Tracat = Pick<Ruta, 'id' | 'color' | 'punts'>;

function limits(tracats: readonly Tracat[], activa: string): [[number, number], [number, number]] {
  const { punts } = tracats.find((r) => r.id === activa)!;
  const lons = punts.map((p) => p[0]);
  const lats = punts.map((p) => p[1]);
  return [
    [Math.min(...lons), Math.min(...lats)],
    [Math.max(...lons), Math.max(...lats)],
  ];
}

function geojson(tracats: readonly Tracat[], activa: string) {
  return {
    type: 'FeatureCollection' as const,
    features: tracats.map((ruta) => ({
      type: 'Feature' as const,
      properties: { id: ruta.id, color: ruta.color, activa: ruta.id === activa ? 1 : 0 },
      geometry: { type: 'LineString' as const, coordinates: ruta.punts.map(([lon, lat]) => [lon, lat]) },
    })),
  };
}

type Props = {
  tracats: readonly Tracat[];
  /** L'id de la ruta ressaltada i enquadrada. */
  activa: string;
  botiga: [number, number];
  etiqueta: string;
  textError: string;
};

export function MapaTracats({ tracats, activa, botiga, etiqueta, textError }: Props) {
  const caixa = useRef<HTMLDivElement>(null);
  const contenidor = useRef<HTMLDivElement>(null);
  const mapa = useRef<MapaLibre | null>(null);
  const aprop = useNearViewport(caixa, '600px');
  const reducedMotion = useReducedMotion();
  const [error, setError] = useState(false);

  // Crea el mapa una sola vegada, quan és a prop.
  useEffect(() => {
    if (!aprop || !contenidor.current || mapa.current) return;
    let cancelat = false;
    import('maplibre-gl')
      .then(({ Map, Marker, NavigationControl, AttributionControl, setWorkerUrl }) => {
        if (cancelat || !contenidor.current) return;
        setWorkerUrl(WORKER);
        const m = new Map({
          container: contenidor.current,
          style: ESTIL,
          bounds: limits(tracats, activa),
          fitBoundsOptions: { padding: 48 },
          attributionControl: false,
          cooperativeGestures: true,
        });
        m.addControl(new NavigationControl({ showCompass: false }), 'top-right');
        m.addControl(new AttributionControl({ compact: true }));
        m.on('load', () => {
          m.addSource('rutes', { type: 'geojson', data: geojson(tracats, activa) });
          m.addLayer({
            id: 'rutes-fons',
            type: 'line',
            source: 'rutes',
            layout: { 'line-join': 'round', 'line-cap': 'round' },
            paint: { 'line-color': '#ffffff', 'line-width': ['case', ['==', ['get', 'activa'], 1], 9, 5], 'line-opacity': 0.9 },
          });
          m.addLayer({
            id: 'rutes-linia',
            type: 'line',
            source: 'rutes',
            layout: { 'line-join': 'round', 'line-cap': 'round' },
            paint: {
              'line-color': ['get', 'color'],
              'line-width': ['case', ['==', ['get', 'activa'], 1], 5, 2.5],
              'line-opacity': ['case', ['==', ['get', 'activa'], 1], 1, 0.45],
            },
          });
          const marca = document.createElement('div');
          marca.className = styles.marcaBotiga ?? '';
          marca.setAttribute('aria-label', 'Tecnibike');
          new Marker({ element: marca }).setLngLat(botiga).addTo(m);
        });
        m.on('error', (e) => console.error('Mapa de rutes', e.error));
        mapa.current = m;
      })
      .catch((e) => {
        console.error("No s'ha pogut carregar el mapa", e);
        setError(true);
      });
    return () => {
      cancelat = true;
    };
  }, [aprop, tracats, activa, botiga]);

  useEffect(() => () => mapa.current?.remove(), []);

  // En canviar de ruta: ressalta-la i enquadra-la.
  useEffect(() => {
    const m = mapa.current;
    if (!m) return;
    const aplica = () => {
      (m.getSource('rutes') as GeoJSONSource | undefined)?.setData(geojson(tracats, activa));
      m.fitBounds(limits(tracats, activa), { padding: 48, duration: reducedMotion ? 0 : 900 });
    };
    if (m.isStyleLoaded() && m.getSource('rutes')) aplica();
    else m.once('idle', aplica);
  }, [tracats, activa, reducedMotion]);

  return (
    <div ref={caixa} className={styles.mapa}>
      <div ref={contenidor} className={styles.lienzo} aria-label={etiqueta} role="region" />
      {error && <p className={styles.error}>{textError}</p>}
    </div>
  );
}
