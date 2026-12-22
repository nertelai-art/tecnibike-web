import type { Ruta } from '@/content/rutes';
import { camiPerfil } from '@/lib/perfil';
import styles from './MapaRutes.module.css';

/** El perfil d'alçada d'una ruta, amb l'alçada mínima i la màxima al peu. */
export function PerfilRuta({ ruta, etiqueta, className = '' }: { ruta: Pick<Ruta, 'punts' | 'color'>; etiqueta: string; className?: string }) {
  const perfil = camiPerfil(ruta.punts, 600, 110);
  return (
    <figure className={`${styles.perfil} ${className}`}>
      <svg viewBox="0 0 600 110" preserveAspectRatio="none" aria-hidden="true">
        <path d={perfil.area} fill={ruta.color} opacity="0.16" />
        <path d={perfil.linia} fill="none" stroke={ruta.color} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <figcaption>
        <span>{etiqueta}</span>
        <span>
          {perfil.min}–{perfil.max} m
        </span>
      </figcaption>
    </figure>
  );
}
