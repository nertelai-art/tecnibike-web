'use client';

// Les tres rutes a la portada: la llista, el mapa (MapaTracats) i, al costat, el resum de la triada amb
// l'enllaç a la seva pàgina.

import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { BOTIGA, rutes, type BiciRuta, type IdRuta } from '@/content/rutes';
import { Link } from '@/i18n/navigation';
import { MapaTracats } from './MapaTracats';
import { PerfilRuta } from './PerfilRuta';
import styles from './MapaRutes.module.css';

export function MapaRutes({ bicis }: { bicis: Record<IdRuta, BiciRuta | null> }) {
  const t = useTranslations('rutes');
  const locale = useLocale();
  const [activa, setActiva] = useState<IdRuta>('gavarres');
  const ruta = rutes.find((r) => r.id === activa)!;

  const km = (m: number) => (m / 1000).toLocaleString(locale, { maximumFractionDigits: 1 });

  return (
    <div className={styles.mapaRutes}>
      <div className={styles.llista} role="tablist" aria-label={t('situacio')}>
        {rutes.map((r) => (
          <button
            key={r.id}
            type="button"
            role="tab"
            aria-selected={r.id === activa}
            className={styles.opcio}
            style={{ '--color': r.color } as React.CSSProperties}
            onClick={() => setActiva(r.id)}
          >
            <span className={styles.tipus}>{t(`llista.${r.id}.tipus`)}</span>
            <strong>{t(`llista.${r.id}.nom`)}</strong>
            <span className={styles.xifres}>
              {t('distancia', { km: km(r.metres) })} · {t('desnivell', { m: r.desnivell })}
            </span>
          </button>
        ))}
      </div>

      <div className={styles.detall} role="tabpanel">
        <MapaTracats tracats={rutes} activa={activa} botiga={BOTIGA} etiqueta={t('mapa', { nom: t(`llista.${activa}.nom`) })} textError={t('errorMapa')} />
        <div className={styles.fitxa}>
          <p className={styles.text}>{t(`llista.${activa}.text`)}</p>
          <PerfilRuta ruta={ruta} etiqueta={t('perfil')} />
          <dl className={styles.dades}>
            <div>
              <dt>{t('etDistancia')}</dt>
              <dd>{t('distancia', { km: km(ruta.metres) })}</dd>
            </div>
            <div>
              <dt>{t('etDesnivell')}</dt>
              <dd>{t('desnivell', { m: ruta.desnivell })}</dd>
            </div>
            <div>
              <dt>{t('bici')}</dt>
              <dd>
                {bicis[ruta.id] ? <Link href={`/lloguer/${bicis[ruta.id]!.id}`}>{bicis[ruta.id]!.nom}</Link> : t(`bicis.${ruta.id}`)}
              </dd>
            </div>
          </dl>
          <Link href={`/rutes/${ruta.id}`} className="boto boto--petit">
            {t('veure')}
          </Link>
          <p className={styles.font}>{t('font')}</p>
        </div>
      </div>
    </div>
  );
}
