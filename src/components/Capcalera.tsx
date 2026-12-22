'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { Link, usePathname } from '@/i18n/navigation';
import { TELEFON, TELEFON_VISIBLE } from '@/lib/contacte';
import { Logo } from './Logo';
import { SelectorIdioma } from './SelectorIdioma';
import styles from './Capcalera.module.css';

const ENLLACOS = [
  { href: '/lloguer', clau: 'lloguer' },
  { href: '/venda', clau: 'venda' },
  { href: '/taller', clau: 'taller' },
  { href: '/#rutes', clau: 'rutes' },
  { href: '/#botiga', clau: 'botiga' },
  { href: '/#visita', clau: 'visita' },
] as const;

export function Capcalera() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [obert, setObert] = useState(false);

  // Amb el menú obert, Escape el tanca i la pàgina de sota no fa scroll.
  useEffect(() => {
    if (!obert) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setObert(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [obert]);

  return (
    <header className={styles.capcalera}>
      <a className="saltar" href="#contingut">
        {t('saltar')}
      </a>
      <div className={styles.barra}>
        <Link
          href="/"
          className={styles.logo}
          aria-label={t('inici')}
          onClick={(event) => {
            // Ja som a l'inici (potser a /#visita, tocant al peu): Next no navegaria, així que pugem.
            if (pathname === '/') {
              event.preventDefault();
              history.replaceState(null, '', window.location.pathname);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <Logo />
        </Link>

        <nav aria-label={t('menu')} className={`${styles.nav} ${obert ? styles.obert : ''}`} id="menu-principal">
          <ul>
            {ENLLACOS.map((enllac) => (
              <li key={enllac.clau}>
                <Link href={enllac.href} onClick={() => setObert(false)}>
                  {t(enllac.clau)}
                </Link>
              </li>
            ))}
          </ul>
          <SelectorIdioma onTria={() => setObert(false)} />
        </nav>

        <div className={styles.accions}>
          <a className={styles.telefon} href={`tel:${TELEFON}`} aria-label={t('truca', { telefon: TELEFON_VISIBLE })} title={TELEFON_VISIBLE}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
            </svg>
          </a>
          <Link href="/#flota" className="boto boto--blau boto--petit">
            {t('reserva')}
          </Link>
          <button
            type="button"
            className={styles.hamburguesa}
            aria-expanded={obert}
            aria-controls="menu-principal"
            aria-label={obert ? t('tancar') : t('menu')}
            onClick={() => setObert((valor) => !valor)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
