import type { Seccio } from '@/content/privacitat';
import { Link } from '@/i18n/navigation';
import styles from './TextLegal.module.css';

// Una pàgina de text legal (avís legal, galetes): títol, data de revisió i seccions.

type Props = { titol: string; tornar: string; actualitzada: string; seccions: Seccio[] };

export function TextLegal({ titol, tornar, actualitzada, seccions }: Props) {
  return (
    <main id="contingut" className={styles.pagina}>
      <div className={`contenidor ${styles.text}`}>
        <Link href="/" className={styles.tornar}>
          {tornar}
        </Link>
        <h1 className="titol-seccio">{titol}</h1>
        <p className={styles.data}>{actualitzada}</p>
        {seccions.map((seccio) => (
          <section key={seccio.titol} className={styles.seccio}>
            <h2 className={styles.subtitol}>{seccio.titol}</h2>
            {seccio.paragrafs?.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {seccio.llista && (
              <ul>
                {seccio.llista.map((linia) => (
                  <li key={linia}>{linia}</li>
                ))}
              </ul>
            )}
            {seccio.despres?.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
        ))}
      </div>
    </main>
  );
}
