import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';
import { CATEGORIES_EQUIPAMENT, FOTOS_EQUIPAMENT, marquesDeCategoria } from '@/content/equipament';
import { PREGUNTES_PORTADA } from '@/content/preguntes';
import type { BiciRuta, IdRuta } from '@/content/rutes';
import type { Ressenya, Valoracio } from '@/lib/plataforma/esquema';
import { Link } from '@/i18n/navigation';
import { CORREU, enllacWhatsapp, MAPS, TELEFON, TELEFON_VISIBLE } from '@/lib/contacte';
import { AnatomiaTaller } from './anatomia/AnatomiaTaller';
import { CarruselMarques } from './marques/CarruselMarques';
import { MapaRutes } from './rutes/MapaRutes';
import { MapaBotiga } from './visita/MapaBotiga';
import { Revela } from './Revela';
import styles from './Seccions.module.css';

// Seccions de l'inici que no necessiten JavaScript al navegador (excepte l'entrada discreta).

/** `ambEnllac`: a la portada, l'enllaç a la pàgina de lloguer. A la mateixa pàgina de lloguer no cal. */
export async function ComFunciona({ ambEnllac = false }: { ambEnllac?: boolean }) {
  const t = await getTranslations('comFunciona');
  const passos = ['u', 'dos', 'tres'] as const;
  return (
    <section className={`seccio ${styles.comFunciona}`} aria-labelledby="com-funciona-titol">
      <div className="contenidor">
        <h2 id="com-funciona-titol" className={styles.titolMig}>
          {t('titol')}
        </h2>
        <ol className={styles.passos}>
          {passos.map((pas, index) => (
            <Revela as="li" key={pas} retard={index * 90} className={styles.pas}>
              <span className={styles.numeroPas}>{index + 1}</span>
              <h3>{t(`passos.${pas}.titol`)}</h3>
              <p>{t(`passos.${pas}.text`)}</p>
            </Revela>
          ))}
        </ol>
        {ambEnllac && (
          <Link href="/lloguer" className="boto boto--clar">
            {t('enllac')}
          </Link>
        )}
      </div>
    </section>
  );
}

export function Taller() {
  // Tota la secció és l'escena del taller: la bici que es desmunta amb el scroll, els bàners i la cita.
  return (
    <section id="taller" className={styles.taller} aria-labelledby="taller-titol">
      <AnatomiaTaller />
    </section>
  );
}

export async function Rutes({ bicis }: { bicis: Record<IdRuta, BiciRuta | null> }) {
  const t = await getTranslations('rutes');
  return (
    <section id="rutes" className={`seccio ${styles.rutes}`} aria-labelledby="rutes-titol">
      <div className="contenidor">
        <p className="situacio">{t('situacio')}</p>
        <h2 id="rutes-titol" className="titol-seccio">
          {t('titol')}
        </h2>
        <p className="intro">{t('intro')}</p>
        <MapaRutes bicis={bicis} />
        <a href="#visita" className="boto boto--clar">
          {t('guia')}
        </a>
      </div>
    </section>
  );
}

export async function Marques() {
  const t = await getTranslations('marques');
  return (
    <section id="marques" className={`seccio ${styles.marques}`} aria-labelledby="marques-titol">
      <div className="contenidor">
        <p className="situacio">{t('situacio')}</p>
        <h2 id="marques-titol" className="titol-seccio">
          {t('titol')}
        </h2>
        <p className="intro">{t('text')}</p>
      </div>
      <CarruselMarques />
    </section>
  );
}

export async function Botiga() {
  const t = await getTranslations('botiga');
  const fotos = [
    { src: '/img/botiga/pinarello-dogma.jpg', clau: 'dogma', classe: styles.fotoGran },
    { src: '/img/botiga/interior-carretera.jpg', clau: 'interiorCarretera', classe: '' },
    { src: '/img/botiga/interior-ebikes.jpg', clau: 'interiorEbikes', classe: '' },
    { src: '/img/botiga/colnago.jpg', clau: 'colnago', classe: '' },
    { src: '/img/botiga/pinarello-carretera.jpg', clau: 'pinarello', classe: '' },
  ] as const;
  return (
    <section id="botiga" className={`seccio ${styles.botiga}`} aria-labelledby="botiga-titol">
      <div className={`contenidor ${styles.botigaGraella}`}>
        <div className={styles.botigaText}>
          <p className="situacio">{t('situacio')}</p>
          <h2 id="botiga-titol" className="titol-seccio">
            {t('titol')}
          </h2>
          <p className="intro">{t('text')}</p>
        </div>
        <ul className={styles.mosaic}>
          {fotos.map((foto, index) => (
            <Revela as="li" key={foto.clau} retard={index * 60} className={`${styles.foto} ${foto.classe}`}>
              <Image src={foto.src} alt={t(`fotos.${foto.clau}`)} fill sizes="(min-width: 980px) 30vw, 50vw" />
            </Revela>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function Equipament() {
  const t = await getTranslations('equipament');
  return (
    <section id="equipament" className={`seccio ${styles.equipament}`} aria-labelledby="equipament-titol">
      <div className="contenidor">
        <div className={styles.capEquipament}>
          <div>
            <p className="situacio">{t('situacio')}</p>
            <h2 id="equipament-titol" className="titol-seccio">
              {t('titol')}
            </h2>
          </div>
          <p className="intro">{t('text')}</p>
        </div>
        <ul className={styles.equipamentGraella}>
          {CATEGORIES_EQUIPAMENT.map((c, index) => (
            <Revela as="li" key={c} retard={(index % 3) * 80} className={styles.categoria}>
              {/* Tota la targeta porta a la categoria de la botiga (preparada per vendre en línia). */}
              <Link href={`/botiga/${c}`} className={styles.enllacCategoria}>
                <Image src={FOTOS_EQUIPAMENT[c].src} alt="" fill sizes="(min-width: 980px) 30vw, (min-width: 640px) 45vw, 90vw" className={styles.fotoCategoria} />
                <span className={styles.textCategoria}>
                  <span className={styles.nomCategoria}>{t(`categories.${c}.nom`)}</span>
                  <span className={styles.descCategoria}>{t(`categories.${c}.text`)}</span>
                  <span className={styles.marquesCategoria}>
                    <span className="sr-only">{t('marques')}: </span>
                    {marquesDeCategoria(c)
                      .map((m) => m.nom)
                      .join(' · ')}
                  </span>
                </span>
              </Link>
            </Revela>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function Ressenyes({ ressenyes, valoracio }: { ressenyes: Ressenya[]; valoracio: Valoracio }) {
  const t = await getTranslations('ressenyes');
  const locale = await getLocale();
  return (
    <section className={`seccio ${styles.ressenyes}`} aria-labelledby="ressenyes-titol">
      <div className="contenidor">
        <div className={styles.capRessenyes}>
          <h2 id="ressenyes-titol" className={styles.titolMig}>
            {t('titol')}
          </h2>
          <p className={styles.nota}>
            <strong>{valoracio.mitjana.toLocaleString(locale)}</strong>
            <span aria-hidden="true" className={styles.estrelles}>
              ★★★★★
            </span>
            <span>
              {valoracio.total} · {t('font')}
            </span>
          </p>
        </div>
        <ul className={styles.ressenyesGraella}>
          {ressenyes.map((r, index) => (
            <Revela as="li" key={r.autor + index} retard={index * 80} className={styles.ressenya}>
              <p className={styles.estrelles} aria-label={t('estrelles', { n: r.estrelles })}>
                {'★'.repeat(r.estrelles)}
              </p>
              <blockquote lang="es">«{r.text}»</blockquote>
              <p className={styles.autor}>
                {r.autor} · {r.quan}
              </p>
            </Revela>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function Preguntes() {
  const t = await getTranslations('faq');
  return (
    <section className={`seccio ${styles.preguntes}`} aria-labelledby="faq-titol">
      <div className={`contenidor ${styles.preguntesGraella}`}>
        <h2 id="faq-titol" className={styles.titolMig}>
          {t('titol')}
        </h2>
        <div>
          {PREGUNTES_PORTADA.map((c) => (
            <details key={c} className={styles.pregunta}>
              <summary>
                {t(`items.${c}.p`)}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{t(`items.${c}.r`)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}


export async function Visita() {
  const t = await getTranslations('visita');
  return (
    <section id="visita" className={`seccio ${styles.visita}`} aria-labelledby="visita-titol">
      <div className={`contenidor ${styles.visitaGraella}`}>
        <div>
          <p className={`situacio ${styles.situacioClara}`}>{t('situacio')}</p>
          <h2 id="visita-titol" className="titol-seccio">
            {t('titol')}
          </h2>
          <address className={styles.adreca}>
            {t('adreca')}
            <br />
            {t('poble')}
          </address>
          <div className={styles.contacte}>
            <a className="boto boto--fosc-sobre-fosc" href={enllacWhatsapp()} target="_blank" rel="noopener noreferrer">
              {t('whatsapp')}
            </a>
            <a className={styles.enllacClar} href={`tel:${TELEFON}`}>
              {t('telefon')} · {TELEFON_VISIBLE}
            </a>
            <a className={styles.enllacClar} href={`mailto:${CORREU}`}>
              {CORREU}
            </a>
          </div>
        </div>
        <div className={styles.horari}>
          <h3>{t('horari')}</h3>
          <dl>
            <div>
              <dt>{t('dies')}</dt>
              <dd>{t('hores')}</dd>
            </div>
            <div>
              <dt>{t('diumenge')}</dt>
              <dd>—</dd>
            </div>
          </dl>
          <a
            className="boto boto--clar"
            href={MAPS}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('mapa')}
          </a>
        </div>
      </div>
      <div className="contenidor">
        <MapaBotiga />
      </div>
    </section>
  );
}

// El peu és a Peu.tsx; es reexporta perquè les pàgines l'importen d'aquí.
export { Peu } from './Peu';
