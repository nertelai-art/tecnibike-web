import { getTranslations } from 'next-intl/server';
import { Peu } from '@/components/Seccions';
import { Link } from '@/i18n/navigation';
import styles from './NoTrobada.module.css';

export default async function NoTrobada() {
  const t = await getTranslations('noTrobada');
  return (
    <>
      <main id="contingut" className={styles.pagina}>
        <div className="contenidor">
          <p className="situacio">404</p>
          <h1 className="titol-seccio">{t('titol')}</h1>
          <p className="intro">{t('text')}</p>
          <div className={styles.botons}>
            <Link href="/" className="boto boto--blau">
              {t('inici')}
            </Link>
            <Link href="/#flota" className="boto boto--clar">
              {t('lloguer')}
            </Link>
            <Link href="/venda" className="boto boto--clar">
              {t('venda')}
            </Link>
          </div>
        </div>
      </main>
      <Peu />
    </>
  );
}
