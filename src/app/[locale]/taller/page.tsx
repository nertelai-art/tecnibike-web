import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ORDRE_PECES } from '@/components/anatomia/anatomia-fases';
import guia from '@/components/botiga/GuiaCategoria.module.css';
import { BotoCita } from '@/components/cita/BotoCita';
import { DialegCita } from '@/components/cita/DialegCita';
import { textPreuServei } from '@/components/cita/preu-servei';
import { DadesEstructurades } from '@/components/DadesEstructurades';
import styles from '@/components/pagines/Pagina.module.css';
import { PreguntesPagina } from '@/components/pagines/Preguntes';
import { Peu } from '@/components/Seccions';
import { PAGINA_TALLER, preguntesTaller } from '@/content/pagina-taller';
import { TELEFON, TELEFON_VISIBLE } from '@/lib/contacte';
import { molles, negoci, preguntes, serveiTaller } from '@/lib/dades-estructurades';
import { plataforma } from '@/lib/plataforma';
import { idioma, metadades } from '@/lib/seo';

// El taller: què s'hi fa a cada peça, a quin preu (el de la plataforma; si la botiga no n'ha posat cap, no se
// n'ensenya cap) i la cita, que s'obre aquí mateix. L'adreça /taller/cita és una altra cosa: redirigeix els
// enllaços vells a la portada amb el diàleg obert.

// Es torna a generar cada 5 minuts (REVALIDA_S de la plataforma), perquè el que canviï a la plataforma
// hi surti: vegeu src/app/revalida.test.ts.
export const revalidate = 300;

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const p = PAGINA_TALLER[idioma(locale)];
  return metadades({ locale, cami: '/taller', titol: p.metaTitol, descripcio: p.metaDescripcio });
}

export default async function PaginaTaller({ params }: Params) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = idioma(locale);
  const p = PAGINA_TALLER[l];
  const [serveis, t, ta, tc, tn] = await Promise.all([
    plataforma.serveisTaller(),
    getTranslations('taller'),
    getTranslations('anatomia'),
    getTranslations('cita'),
    getTranslations('nav'),
  ]);
  const peces = ORDRE_PECES.map((peca) => ({ peca, nom: ta(`peces.${peca}.servei`), servei: serveis.find((s) => s.peca === peca) }));

  const ambPreus = serveis.some((s) => s.preu !== null);
  const faq = preguntesTaller(l, ambPreus);

  return (
    <>
      <main id="contingut" className={styles.pagina}>
        <header className={styles.cap}>
          <div className={`contenidor ${styles.capGraella}`} data-foto>
            <div>
              <p className="situacio">{t('situacio')}</p>
              <h1 className={styles.titol}>{p.titol}</h1>
              <p className="intro">{p.intro}</p>
              <div className={styles.botons}>
                <BotoCita className="boto boto--blau">{ta('ctaCita')}</BotoCita>
                <a className="boto boto--clar" href={`tel:${TELEFON}`}>
                  {p.electriques.trucar.replace('{telefon}', TELEFON_VISIBLE)}
                </a>
              </div>
            </div>
            <Image src="/video/anatomia-final.webp" alt="" width={1600} height={892} priority sizes="(min-width: 900px) 46vw, 92vw" className={styles.fotoCap} />
          </div>
        </header>

        <div className="contenidor">
          <section className={styles.bloc} aria-labelledby="serveis-titol">
            <h2 id="serveis-titol">{p.serveis}</h2>
            {ambPreus && <p className={styles.blocIntro}>{p.serveisIntro}</p>}
            <ul className={styles.serveis}>
              {peces.map(({ peca, nom, servei }) => (
                <li key={peca} className={styles.servei}>
                  <p className={styles.serveiPeca}>{ta(`peces.${peca}.nom`)}</p>
                  <h3>{nom}</h3>
                  <p className={styles.serveiText}>{p.peces[peca]}</p>
                  <div className={styles.serveiPeu}>
                    <p className={styles.preu}>
                      {servei && textPreuServei(servei, { consultar: tc('preuConsultar'), desDe: (preu) => ta('desDe', { preu }) }, locale)}
                      {servei?.ficticia && <span className="mostra">*</span>}
                    </p>
                    <BotoCita peca={peca} className="boto boto--clar boto--petit">
                      {p.citaPeca}
                      <span className="sr-only">: {nom}</span>
                    </BotoCita>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.franja} aria-labelledby="ebikes-titol">
            <h2 id="ebikes-titol">{p.electriques.titol}</h2>
            <div>
              {p.electriques.text.map((text) => (
                <p key={text.slice(0, 24)}>{text}</p>
              ))}
              <a className="boto boto--fosc-sobre-fosc" href={`tel:${TELEFON}`}>
                {p.electriques.trucar.replace('{telefon}', TELEFON_VISIBLE)}
              </a>
            </div>
          </section>

          <section className={guia.bloc} aria-labelledby="com-va-titol">
            <h2 id="com-va-titol" className={guia.titol}>
              {p.com.titol}
            </h2>
            <ol className={guia.consells}>
              {p.com.passos.map((pas) => (
                <li key={pas.titol}>
                  <h3>{pas.titol}</h3>
                  <p>{pas.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <PreguntesPagina id="preguntes-taller" titol={p.preguntesTitol} items={faq} />
          <p className={styles.nota}>{p.nota}</p>
        </div>
        <DadesEstructurades
          nodes={[
            negoci(),
            molles(l, [{ nom: tn('inici') }, { nom: tn('taller'), cami: '/taller' }]),
            serveiTaller(l, p.titol, p.metaDescripcio, peces),
            preguntes(faq),
          ]}
        />
      </main>
      <Peu />
      <DialegCita serveis={serveis} />
    </>
  );
}
