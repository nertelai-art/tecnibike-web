import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Peu } from '@/components/Seccions';
import { ContacteVenda } from '@/components/venda/ContacteVenda';
import { Galeria } from '@/components/venda/Galeria';
import { textPreuVenda } from '@/components/venda/preu';
import { Link } from '@/i18n/navigation';
import { TELEFON, TELEFON_VISIBLE } from '@/lib/contacte';
import { DadesEstructurades } from '@/components/DadesEstructurades';
import { molles, negoci, producteVenda } from '@/lib/dades-estructurades';
import { plataforma } from '@/lib/plataforma';
import { idioma, metadades } from '@/lib/seo';
import { formatEuros } from '@/lib/preus';
import styles from '@/components/venda/Venda.module.css';

// Fitxa d'una bici en venda: la foto, el preu, les talles, la descripció i la fitxa tècnica (els camps
// que la botiga hi ha posat al catàleg). Tecnibike encara no ven en línia: amb el formulari, l'equip
// truca i la reserva a la botiga. Si la plataforma encara no pot rebre la petició, es demana que truquin.

// Es torna a generar cada 5 minuts (REVALIDA_S de la plataforma), perquè el que canviï a la plataforma
// hi surti: vegeu src/app/revalida.test.ts.
export const revalidate = 300;

type Params = { params: Promise<{ locale: string; id: string }> };

export async function generateStaticParams() {
  return (await plataforma.bicisVenda()).map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, id } = await params;
  const bici = await plataforma.biciVenda(id);
  if (!bici) return {};
  const t = await getTranslations({ locale, namespace: 'seo' });
  const nom = [bici.marca, bici.nom].filter(Boolean).join(' ');
  return {
    ...metadades({
      locale,
      cami: `/venda/${bici.id}`,
      titol: t('biciVendaTitol', { nom }),
      descripcio: bici.descripcio ?? t('biciVendaDescripcio', { nom }),
      imatge: bici.imatge,
    }),
    // Una bici de mostra no ha de sortir als cercadors.
    ...(bici.ficticia && { robots: { index: false } }),
  };
}

/** El nom d'un camp del catàleg («quadre», «elèctrica») amb la primera lletra en majúscula. */
const nomCamp = (camp: string) => camp.charAt(0).toLocaleUpperCase() + camp.slice(1);

export default async function FitxaVenda({ params }: Params) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const [bici, ambFormulari] = await Promise.all([plataforma.biciVenda(id), plataforma.contacteVendaEnLinia()]);
  if (!bici) notFound();
  const [t, tn] = await Promise.all([getTranslations('venda'), getTranslations('nav')]);
  const nom = [bici.marca, bici.nom].filter(Boolean).join(' ');
  // Totes les fotos de la plataforma (la principal la primera); si no en dona la llista, la principal.
  const fotos = bici.imatges.length ? bici.imatges : bici.imatge ? [bici.imatge] : [];

  return (
    <>
      <DadesEstructurades
        nodes={[
          negoci(),
          producteVenda(bici, idioma(locale)),
          molles(idioma(locale), [{ nom: tn('inici') }, { nom: t('titol'), cami: '/venda' }, { nom, cami: `/venda/${bici.id}` }]),
        ]}
      />
      <main id="contingut" className={styles.pagina}>
        <div className={`contenidor ${styles.fitxa}`}>
          <Link href="/venda" className={styles.tornar}>
            {t('tornar')}
          </Link>

          <Galeria fotos={fotos} alt={nom} transicio={`venda-${bici.id}`} etiquetes={fotos.map((_, i) => t('foto', { n: i + 1, total: fotos.length }))}>
            {bici.ficticia && <span className={styles.etiquetaMostra}>{t('mostraEtiqueta')}</span>}
          </Galeria>

          <div className={styles.info}>
            {bici.marca && <p className={styles.marca}>{bici.marca}</p>}
            <h1>{bici.nom}</h1>

            {bici.ficticia ? (
              <p className={styles.avisMostra} role="note">
                <strong>{t('mostraEtiqueta')}</strong>
                <span>{t('mostraFitxa')}</span>
              </p>
            ) : (
              <>
                <p className={styles.preuGran}>
                  {textPreuVenda(bici, t, locale)}
                  {bici.preu !== null && <small>{t(bici.ivaInclos ? 'ivaInclos' : 'ivaNoInclos')}</small>}
                </p>
                {bici.disponibilitat && (
                  <p className={styles.disponibilitat} data-estat={bici.disponibilitat}>
                    {t(`disponibilitat.${bici.disponibilitat}`)}
                    {bici.disponibilitat === 'disponible' && bici.estoc !== null && bici.estoc > 0 && <> · {t('enEstoc', { n: bici.estoc })}</>}
                  </p>
                )}
              </>
            )}

            {bici.variants.length > 0 && (
              <>
                <p className={styles.etiqueta}>{bici.nomVariants ?? t('opcions')}</p>
                <ul className={styles.variants}>
                  {bici.variants.map((v) => (
                    <li key={v.nom} data-esgotada={v.estoc === 0 || undefined}>
                      {v.nom}
                      {/* El preu d'una talla, només si no és el de la bici. */}
                      {!bici.ficticia && v.preu !== null && v.preu !== bici.preu && <small>{formatEuros(v.preu, locale)}</small>}
                      {/* Quantes en queden, si la botiga en porta el compte. */}
                      {v.estoc !== null && <small>{v.estoc === 0 ? t('talla.esgotada') : t('talla.queden', { n: v.estoc })}</small>}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {/* Les bicis de mostra no estan a la venda: no s'hi demana res. */}
            {!bici.ficticia &&
              (ambFormulari ? (
                <ContacteVenda biciId={bici.id} nomBici={nom} variants={bici.variants.map((v) => v.nom)} nomVariants={bici.nomVariants ?? t('opcions')} />
              ) : (
                <div className={styles.accions}>
                  <a className="boto boto--blau" href={`tel:${TELEFON}`}>
                    {t('trucar', { telefon: TELEFON_VISIBLE })}
                  </a>
                </div>
              ))}
            <p className={styles.nota}>{t('nota')}</p>

            {bici.descripcio && <p className={styles.descripcio}>{bici.descripcio}</p>}

            {bici.fitxa.length > 0 && (
              <section aria-labelledby="fitxa-tecnica">
                <h2 id="fitxa-tecnica" className={styles.etiqueta}>
                  {t('fitxaTecnica')}
                </h2>
                <dl className={styles.taula} style={{ marginTop: 14 }}>
                  {bici.fitxa.map((f) => (
                    <div key={f.camp} style={{ display: 'contents' }}>
                      <dt>{nomCamp(f.camp)}</dt>
                      <dd>{typeof f.valor === 'boolean' ? t(f.valor ? 'si' : 'no') : f.valor}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            <p className={styles.lloguer}>
              {t('lloguer')} <Link href="/#flota">{t('lloguerEnllac')}</Link>
            </p>
          </div>
        </div>
      </main>
      <Peu />
    </>
  );
}
