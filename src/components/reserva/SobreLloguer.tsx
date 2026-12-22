import { getLocale, getTranslations } from 'next-intl/server';
import { FITXES_LLOGUER, tipusLloguer } from '@/content/fitxes-lloguer';
import { rutesPerBici } from '@/content/rutes';
import { Link } from '@/i18n/navigation';
import type { BiciLloguer } from '@/lib/plataforma/esquema';
import { formatEuros } from '@/lib/preus';
import { idioma } from '@/lib/seo';
import styles from './SobreLloguer.module.css';

// Sota la reserva: per a qui és la bici, els preus per dia i la ruta que hi va bé. És el text que
// llegeixen els cercadors i els assistents; abans la fitxa només tenia el formulari.

export async function SobreLloguer({ bici }: { bici: BiciLloguer }) {
  const [t, tf, tr, locale] = await Promise.all([getTranslations('sobreLloguer'), getTranslations('flota'), getTranslations('rutes'), getLocale()]);
  const l = idioma(locale);
  const { nom, text } = FITXES_LLOGUER[tipusLloguer(bici)];
  const { tarifa } = bici;
  const trams = (
    [
      ['migDia', tarifa.migDia],
      ['dia', tarifa.dia],
      ['de2a6', tarifa.de2a6],
      ['mesDe6', tarifa.mesDe6],
    ] as const
  ).filter((tram): tram is [(typeof tram)[0], number] => tram[1] !== undefined);
  const rutes = rutesPerBici(bici);
  return (
    <section className={styles.sobre} aria-labelledby="sobre-titol">
      <div>
        <h2 id="sobre-titol">{t('titol', { nom: nom[l] })}</h2>
        {bici.descripcio && <p className={styles.text}>{bici.descripcio}</p>}
        <p className={styles.text}>{text[l]}</p>
        {rutes.length > 0 && (
          <p className={styles.text}>
            {t('ruta')}{' '}
            {rutes.map((r) => (
              <Link key={r} href={`/rutes/${r}`}>
                {tr(`llista.${r}.nom`)}
              </Link>
            ))}
          </p>
        )}
      </div>
      <div className={styles.preus}>
        <h3>{t('preus')}</h3>
        <dl>
          {trams.map(([tram, preu]) => (
            <div key={tram}>
              <dt>{tf(`tarifes.${tram}`)}</dt>
              <dd>{formatEuros(preu, locale)}</dd>
            </div>
          ))}
        </dl>
        <p>{t('nota', { talles: bici.talles.join(' · ') })}</p>
      </div>
    </section>
  );
}
