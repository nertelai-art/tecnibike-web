import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import guia from '@/components/botiga/GuiaCategoria.module.css';
import { DadesEstructurades } from '@/components/DadesEstructurades';
import styles from '@/components/pagines/Pagina.module.css';
import { PreguntesPagina } from '@/components/pagines/Preguntes';
import { TargetesRutes } from '@/components/pagines/TargetesRutes';
import { ComFunciona, Peu } from '@/components/Seccions';
import { PAGINA_LLOGUER } from '@/content/pagina-lloguer';
import { Link } from '@/i18n/navigation';
import { llistaLloguer, molles, negoci, preguntes } from '@/lib/dades-estructurades';
import { optimitzable } from '@/lib/imatges';
import { plataforma } from '@/lib/plataforma';
import { categoriaLloguer } from '@/lib/plataforma/esquema';
import { formatEuros, preuMinimPerDia, preuPerDia } from '@/lib/preus';
import { idioma, metadades } from '@/lib/seo';

// Lloguer a Sant Antoni de Calonge, Platja d'Aro i Palamós: la taula de preus de tota la flota, quina bici
// triar, com funciona i les preguntes. Una sola pàgina per a tota la zona, no una per poble (serien la mateixa
// pàgina repetida). Cada bici té la seva fitxa, amb la reserva, a /lloguer/<id>.

// Es torna a generar cada 5 minuts (REVALIDA_S de la plataforma), perquè el que canviï a la plataforma
// hi surti: vegeu src/app/revalida.test.ts.
export const revalidate = 300;

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const p = PAGINA_LLOGUER[idioma(locale)];
  const minim = Math.min(...(await plataforma.flota()).map((b) => preuMinimPerDia(b.tarifa)));
  return metadades({ locale, cami: '/lloguer', titol: p.metaTitol, descripcio: p.metaDescripcio(formatEuros(minim, locale)) });
}

export default async function PaginaLloguer({ params }: Params) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = idioma(locale);
  const p = PAGINA_LLOGUER[l];
  const [flota, t, tf, tr, tn] = await Promise.all([
    plataforma.flota(),
    getTranslations('flota'),
    getTranslations('faq'),
    getTranslations('reserva'),
    getTranslations('nav'),
  ]);
  const euros = (centims: number) => formatEuros(centims, locale);
  const minim = euros(Math.min(...flota.map((b) => preuMinimPerDia(b.tarifa))));
  const dia = euros(Math.min(...flota.map((b) => b.tarifa.dia)));
  const migDia = flota.flatMap((b) => (b.tarifa.migDia === undefined ? [] : [{ nom: b.nom, preu: b.tarifa.migDia }]));
  const ambMigDia = migDia.length > 0;
  const categories = categoriaLloguer.options.filter((c) => flota.some((b) => b.categoria === c));
  const portada = flota.find((b) => b.categoria === 'carretera') ?? flota[0];

  // Les pròpies de la pàgina, amb els preus d'ara. Les de talla, pedals i condicions són les mateixes de la
  // portada: es veuen, però a les dades estructurades només hi van un cop, a la portada.
  const q = p.preguntes;
  const propies = [
    { pregunta: q.preu.pregunta, resposta: q.preu.resposta(dia, minim) },
    q.comReservo,
    q.recollida,
    ...(ambMigDia ? [{ pregunta: q.migDia.pregunta, resposta: q.migDia.resposta(migDia.map((b) => b.nom).join(', '), euros(Math.min(...migDia.map((b) => b.preu)))) }] : []),
  ];
  const compartides = (['talla', 'pedals', 'fianca', 'cancel', 'hotel'] as const).map((c) => ({ pregunta: tf(`items.${c}.p`), resposta: tf(`items.${c}.r`) }));

  const trams = (tarifa: (typeof flota)[number]['tarifa']) => [
    { clau: 'dia', preu: tarifa.dia },
    ...(ambMigDia ? [{ clau: 'migDia', preu: tarifa.migDia ?? null }] : []),
    // Un tram sense preu propi hereta el del tram anterior, com en fer la reserva.
    { clau: 'de2a6', preu: preuPerDia(tarifa, { tipus: 'dies', dies: 2 }) },
    { clau: 'mesDe6', preu: preuPerDia(tarifa, { tipus: 'dies', dies: 7 }) },
  ] as { clau: 'dia' | 'migDia' | 'de2a6' | 'mesDe6'; preu: number | null }[];

  return (
    <>
      <main id="contingut" className={styles.pagina}>
        <header className={styles.cap}>
          <div className={`contenidor ${styles.capGraella}`} data-foto>
            <div>
              <p className="situacio">{p.situacio}</p>
              <h1 className={styles.titol}>{p.titol}</h1>
              <p className="intro">{p.intro}</p>
              <div className={styles.botons}>
                <a className="boto boto--blau" href="#preus">
                  {p.botoPreus}
                </a>
                <p className={styles.preu}>{p.desDe(minim)}</p>
              </div>
            </div>
            {portada && (
              <Image src={portada.imatge} alt="" width={1200} height={720} priority sizes="(min-width: 900px) 46vw, 92vw" unoptimized={!optimitzable(portada.imatge)} className={styles.biciCap} />
            )}
          </div>
        </header>

        <div className="contenidor">
          <section id="preus" className={styles.bloc} aria-labelledby="preus-titol">
            <h2 id="preus-titol">{p.preus}</h2>
            <p className={styles.blocIntro}>{p.preusIntro}</p>
            <div className={styles.taulaEmbolcall}>
              <table className={`${styles.taula} ${styles.taulaPreus}`}>
                <caption className="sr-only">{t('tarifes.titol')}</caption>
                <thead>
                  <tr>
                    <th scope="col">{t('tarifes.bici')}</th>
                    {(['dia', ...(ambMigDia ? (['migDia'] as const) : []), 'de2a6', 'mesDe6'] as const).map((tram) => (
                      <th key={tram} scope="col">
                        {t(`tarifes.${tram}`)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {flota.map((bici) => (
                    <tr key={bici.id}>
                      <th scope="row">
                        <Link href={`/lloguer/${bici.id}`}>{bici.nom}</Link>
                        <small>
                          {t(`categories.${bici.categoria}`)} · {p.talles}: {bici.talles.join(', ')}
                        </small>
                      </th>
                      {trams(bici.tarifa).map(({ clau, preu }) => (
                        <td key={clau} data-nom={t(`tarifes.${clau}`)} data-buit={preu === null || undefined}>
                          {preu === null ? '—' : euros(preu)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className={styles.inclou} aria-label={tr('fitxa.titol')}>
              {(['revisada', 'talla', 'casc', 'kit'] as const).map((c) => (
                <li key={c}>{tr(`fitxa.items.${c}`)}</li>
              ))}
            </ul>
          </section>

          <section className={guia.bloc} aria-labelledby="quina-titol">
            <h2 id="quina-titol" className={guia.titol}>
              {p.quina}
            </h2>
            <ul className={guia.tipus}>
              {categories.map((c) => (
                <li key={c}>
                  <h3>{t(`categories.${c}`)}</h3>
                  <p>{p.categories[c]}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <ComFunciona />

        <div className="contenidor">
          <section className={guia.bloc} aria-labelledby="zona-titol">
            <h2 id="zona-titol" className={guia.titol}>
              {p.zona.titol}
            </h2>
            <ul className={guia.tipus}>
              {p.zona.llocs.map((lloc) => (
                <li key={lloc.nom}>
                  <h3>{lloc.nom}</h3>
                  <p>{lloc.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className={guia.bloc} aria-labelledby="rutes-titol">
            <h2 id="rutes-titol" className={guia.titol}>
              {p.rutes.titol}
            </h2>
            <p className={styles.blocIntro}>{p.rutes.text}</p>
            <TargetesRutes />
          </section>

          <PreguntesPagina id="preguntes-lloguer" titol={p.preguntesTitol} items={[...propies, ...compartides]} />
          <p className={styles.nota}>{p.nota}</p>
        </div>
        <DadesEstructurades
          nodes={[negoci(), molles(l, [{ nom: tn('inici') }, { nom: tn('lloguer'), cami: '/lloguer' }]), llistaLloguer(flota, l, p.preus), preguntes(propies)]}
        />
      </main>
      <Peu />
    </>
  );
}
