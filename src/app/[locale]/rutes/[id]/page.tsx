import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { DadesEstructurades } from '@/components/DadesEstructurades';
import styles from '@/components/pagines/Pagina.module.css';
import { TargetesRutes } from '@/components/pagines/TargetesRutes';
import { MapaTracats } from '@/components/rutes/MapaTracats';
import { PerfilRuta } from '@/components/rutes/PerfilRuta';
import { Peu } from '@/components/Seccions';
import { ETIQUETES_RUTA, PAGINES_RUTES } from '@/content/pagines-rutes';
import { bicisPerRuta, BOTIGA, fitxerGpx, puntsDePas, rutes, surtDeLaBotiga } from '@/content/rutes';
import { Link } from '@/i18n/navigation';
import { TELEFON, TELEFON_VISIBLE } from '@/lib/contacte';
import { molles, negoci, rutaBici } from '@/lib/dades-estructurades';
import { optimitzable } from '@/lib/imatges';
import { formatKm } from '@/lib/perfil';
import { plataforma } from '@/lib/plataforma';
import { formatEuros, preuMinimPerDia } from '@/lib/preus';
import { idioma, metadades } from '@/lib/seo';

// Una ruta: el mapa, el perfil, per on passa, el GPX per baixar i la bici de la flota que hi va bé.

// Es torna a generar cada 5 minuts (REVALIDA_S de la plataforma), perquè el que canviï a la plataforma
// hi surti: vegeu src/app/revalida.test.ts.
export const revalidate = 300;

type Params = { params: Promise<{ locale: string; id: string }> };

export function generateStaticParams() {
  return rutes.map(({ id }) => ({ id }));
}

const rutaDe = (id: string) => rutes.find((r) => r.id === id);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, id } = await params;
  const ruta = rutaDe(id);
  if (!ruta) return {};
  const t = await getTranslations({ locale, namespace: 'rutes' });
  const km = formatKm(ruta.metres, locale);
  return metadades({
    locale,
    cami: `/rutes/${ruta.id}`,
    titol: PAGINES_RUTES[ruta.id][idioma(locale)].metaTitol(km),
    descripcio: `${t('distancia', { km })}, ${t('desnivell', { m: ruta.desnivell })}. ${t(`llista.${ruta.id}.text`)}`,
  });
}

export default async function PaginaRuta({ params }: Params) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const ruta = rutaDe(id);
  if (!ruta) notFound();
  const l = idioma(locale);
  const pagina = PAGINES_RUTES[ruta.id][l];
  const e = ETIQUETES_RUTA[l];
  const [flota, t, tn] = await Promise.all([plataforma.flota(), getTranslations('rutes'), getTranslations('nav')]);
  const triada = bicisPerRuta(flota)[ruta.id];
  const bici = flota.find((b) => b.id === triada?.id);
  const punts = puntsDePas(ruta);
  const nom = t(`llista.${ruta.id}.nom`);
  const deLaBotiga = surtDeLaBotiga(ruta);
  const sortida = deLaBotiga ? e.sortidaBotiga : e.sortidaCalonge;
  const inici = ruta.punts[0]!;
  const recorregut = [
    { nom: sortida, metres: 0, alt: inici[2] },
    ...punts,
    { nom: sortida, metres: ruta.metres, alt: ruta.punts.at(-1)![2] },
  ];

  return (
    <>
      <main id="contingut" className={styles.pagina}>
        <header className={styles.cap}>
          <div className={`contenidor ${styles.capGraella}`} data-foto>
            <div>
              <Link href="/#rutes" className={styles.tornar}>
                {e.tornar}
              </Link>
              <p className="situacio">{t(`llista.${ruta.id}.tipus`)}</p>
              <h1 className={styles.titol}>{pagina.titol}</h1>
              <p className="intro">{t(`llista.${ruta.id}.text`)}</p>
              <dl className={styles.dades}>
                <div>
                  <dt>{t('etDistancia')}</dt>
                  <dd>{t('distancia', { km: formatKm(ruta.metres, locale) })}</dd>
                </div>
                <div>
                  <dt>{t('etDesnivell')}</dt>
                  <dd>{t('desnivell', { m: ruta.desnivell })}</dd>
                </div>
                <div>
                  <dt>{e.puntAlt}</dt>
                  <dd>{Math.max(...ruta.punts.map((p) => p[2]))} m</dd>
                </div>
                <div>
                  <dt>{e.sortida}</dt>
                  <dd>{sortida}</dd>
                </div>
              </dl>
              <div className={styles.botons}>
                <a className="boto boto--blau" href={`/gpx/${fitxerGpx(ruta.id)}`} download>
                  {e.gpx}
                </a>
                <Link className="boto boto--clar" href={bici ? `/lloguer/${bici.id}` : '/lloguer'}>
                  {e.llogar}
                </Link>
              </div>
              <p className={styles.ajuda}>
                {e.gpxAjuda} {!deLaBotiga && e.sortidaCalongeAjuda}
              </p>
            </div>
            <div className={styles.mapaRuta}>
              <MapaTracats
                tracats={[{ id: ruta.id, color: ruta.color, punts: ruta.punts }]}
                activa={ruta.id}
                botiga={BOTIGA}
                etiqueta={t('mapa', { nom })}
                textError={t('errorMapa')}
              />
            </div>
          </div>
        </header>

        <div className="contenidor">
          <div className={`${styles.perfilCaixa} ${styles.bloc}`}>
            <PerfilRuta ruta={ruta} etiqueta={t('perfil')} className={styles.perfilRuta} />
            <p className={styles.font}>{t('font')}</p>
          </div>

          <div className={styles.duesColumnes}>
            <div>
              <section aria-labelledby="com-es-titol">
                <h2 id="com-es-titol">{e.comEs}</h2>
                {pagina.text.map((text) => (
                  <p key={text.slice(0, 24)} className={styles.paragraf}>
                    {text}
                  </p>
                ))}
              </section>

              <h3 id="punts-titol">{e.perOnPassa}</h3>
              <div className={styles.taulaEmbolcall}>
                <table className={styles.taula} aria-labelledby="punts-titol">
                  <thead>
                    <tr>
                      <th scope="col">{e.lloc}</th>
                      <th scope="col">{e.km}</th>
                      <th scope="col">{e.alcada}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recorregut.map((p) => (
                      <tr key={p.metres}>
                        <th scope="row">{p.nom}</th>
                        <td>{formatKm(p.metres, locale)}</td>
                        <td>{p.alt} m</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3>{e.abans}</h3>
              <ul className={styles.avisos}>
                {e.avisos.map((avis) => (
                  <li key={avis.slice(0, 24)}>{avis}</li>
                ))}
              </ul>
            </div>

            {bici && (
              <aside className={styles.bici} aria-labelledby="bici-titol">
                <Image src={bici.imatge} alt="" width={640} height={380} sizes="(min-width: 900px) 34vw, 86vw" unoptimized={!optimitzable(bici.imatge)} />
                <h2 id="bici-titol">{e.bici}</h2>
                <p className={styles.biciNom}>{bici.nom}</p>
                <p>
                  {e.desDe(formatEuros(preuMinimPerDia(bici.tarifa), locale))}. {e.biciText}
                </p>
                <Link href={`/lloguer/${bici.id}`} className="boto boto--blau">
                  {e.reservar}
                </Link>
                <p className={styles.nota}>{e.nota}</p>
              </aside>
            )}
          </div>

          <section className={styles.franja} aria-labelledby="guia-titol">
            <h2 id="guia-titol">{e.guia}</h2>
            <p>
              {e.guiaText.split('{telefon}')[0]}
              <a href={`tel:${TELEFON}`}>{TELEFON_VISIBLE}</a>
            </p>
          </section>

          <section className={styles.bloc} aria-labelledby="altres-titol">
            <h2 id="altres-titol">{e.altres}</h2>
            <TargetesRutes menys={ruta.id} />
          </section>
        </div>
        <DadesEstructurades
          nodes={[
            negoci(),
            molles(l, [{ nom: tn('inici') }, { nom, cami: `/rutes/${ruta.id}` }]),
            rutaBici(l, ruta.id, pagina.titol, pagina.text.join(' '), punts),
          ]}
        />
      </main>
      <Peu />
    </>
  );
}
