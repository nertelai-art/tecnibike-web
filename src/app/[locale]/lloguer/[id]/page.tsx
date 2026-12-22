import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ViewTransition } from 'react';
import { ReservaLloguer } from '@/components/reserva/ReservaLloguer';
import { Peu } from '@/components/Seccions';
import { Link } from '@/i18n/navigation';
import { optimitzable } from '@/lib/imatges';
import { DadesEstructurades } from '@/components/DadesEstructurades';
import { SobreLloguer } from '@/components/reserva/SobreLloguer';
import { FITXES_LLOGUER, tipusLloguer } from '@/content/fitxes-lloguer';
import { molles, negoci, producteLloguer } from '@/lib/dades-estructurades';
import { plataforma } from '@/lib/plataforma';
import { formatEuros, preuMinimPerDia } from '@/lib/preus';
import { idioma, metadades } from '@/lib/seo';
import styles from '@/components/reserva/Reserva.module.css';

type Params = { params: Promise<{ locale: string; id: string }> };

// Es torna a generar cada 5 minuts (REVALIDA_S de la plataforma), perquè el que canviï a la plataforma
// hi surti: vegeu src/app/revalida.test.ts.
export const revalidate = 300;

export async function generateStaticParams() {
  return (await plataforma.flota()).map((bici) => ({ id: bici.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, id } = await params;
  const bici = await plataforma.bici(id);
  if (!bici) return {};
  const t = await getTranslations({ locale, namespace: 'seo' });
  const nom = FITXES_LLOGUER[tipusLloguer(bici)].nom[idioma(locale)];
  // L'adreça és la d'ara de la bici, encara que s'hi hagi arribat per una de vella.
  return metadades({
    locale,
    cami: `/lloguer/${bici.id}`,
    titol: t('lloguerTitol', { nom, bici: bici.nom }),
    descripcio: t('lloguerDescripcio', { nom, bici: bici.nom, preu: formatEuros(preuMinimPerDia(bici.tarifa), locale), talles: bici.talles.join(', ') }),
    // La foto de la flota és una retallada: per compartir, la general.
  });
}

export default async function FitxaLloguer({ params }: Params) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const [bici, flota, extres, horari, configuracio, nutricio] = await Promise.all([
    plataforma.bici(id),
    plataforma.flota(),
    plataforma.extres(),
    plataforma.horari(),
    plataforma.configuracioReserves(),
    plataforma.nutricio(),
  ]);
  if (!bici) notFound();
  const t = await getTranslations('reserva');
  const tn = await getTranslations('nav');
  const l = idioma(locale);
  const fitxa = FITXES_LLOGUER[tipusLloguer(bici)];
  const inclou = ['revisada', 'talla', 'casc', 'kit'] as const;

  return (
    <>
      <main id="contingut" className={styles.pagina}>
        <div className="contenidor">
          <ReservaLloguer
            bici={bici}
            flota={flota}
            extres={extres}
            nutricio={configuracio.nutricio.actiu ? nutricio : []}
            horari={horari}
            configuracio={configuracio}
            foto={
              // El mateix nom que a la targeta de la flota: la bici creix i es col·loca (vegeu globals.css).
              <ViewTransition name={`bici-${bici.id}`} share="morph" default="none">
                <div className={styles.escenari}>
                  {/* Sobre la foto i sense text, a la cantonada on no hi ha bici: així no ocupa una línia sencera. */}
                  <Link href="/#flota" className={styles.tornar} aria-label={t('tornar')} title={t('tornar')}>
                    <span aria-hidden="true">←</span>
                  </Link>
                  {/* A escriptori, la mateixa mida que la targeta: la foto ja és baixada i la transició no l'espera. */}
                  <Image src={bici.imatge} alt={bici.nom} width={1200} height={720} priority sizes="(min-width: 1100px) 400px, 90vw" unoptimized={!optimitzable(bici.imatge)} />
                </div>
              </ViewTransition>
            }
            inclou={
              <section className={styles.inclou} aria-labelledby="inclou-titol">
                <h2 id="inclou-titol">{t('fitxa.titol')}</h2>
                <ul>
                  {inclou.map((clau) => (
                    <li key={clau}>{t(`fitxa.items.${clau}`)}</li>
                  ))}
                </ul>
              </section>
            }
          />
          <SobreLloguer bici={bici} />
        </div>
        <DadesEstructurades
          nodes={[
            negoci(),
            producteLloguer(bici, l, bici.nom, bici.descripcio ?? fitxa.text[l]),
            molles(l, [{ nom: tn('inici') }, { nom: tn('lloguer'), cami: '/lloguer' }, { nom: bici.nom, cami: `/lloguer/${bici.id}` }]),
          ]}
        />
      </main>
      <Peu />
    </>
  );
}
