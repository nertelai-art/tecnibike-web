import { getLocale, getTranslations } from 'next-intl/server';
import type { CSSProperties } from 'react';
import { rutes, type IdRuta } from '@/content/rutes';
import { Link } from '@/i18n/navigation';
import { formatKm } from '@/lib/perfil';
import styles from './Pagina.module.css';

/** Les rutes en targetes que porten a la seva pàgina. `menys`: la ruta on ja som. */
export async function TargetesRutes({ menys }: { menys?: IdRuta }) {
  const [t, locale] = await Promise.all([getTranslations('rutes'), getLocale()]);
  return (
    <ul className={styles.targetes}>
      {rutes
        .filter((r) => r.id !== menys)
        .map((r) => (
          <li key={r.id}>
            <Link href={`/rutes/${r.id}`} className={styles.targeta} style={{ '--color': r.color } as CSSProperties}>
              <span className={styles.tipus}>{t(`llista.${r.id}.tipus`)}</span>
              <strong>{t(`llista.${r.id}.nom`)}</strong>
              <span className={styles.xifres}>
                {t('distancia', { km: formatKm(r.metres, locale) })} · {t('desnivell', { m: r.desnivell })}
              </span>
            </Link>
          </li>
        ))}
    </ul>
  );
}
