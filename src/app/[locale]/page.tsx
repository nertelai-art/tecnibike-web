import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { BarraBici } from '@/components/BarraBici';
import { DialegCita } from '@/components/cita/DialegCita';
import { Flota } from '@/components/Flota';
import { Portada } from '@/components/Portada';
import { WhatsappFlotant } from '@/components/WhatsappFlotant';
import { Botiga, ComFunciona, Equipament, Marques, Peu, Preguntes, Ressenyes, Rutes, Taller, Visita } from '@/components/Seccions';
import { DadesEstructurades } from '@/components/DadesEstructurades';
import { PREGUNTES_PORTADA } from '@/content/preguntes';
import { bicisPerRuta } from '@/content/rutes';
import { lloc, negoci, preguntes } from '@/lib/dades-estructurades';
import { plataforma } from '@/lib/plataforma';
import { idioma, metadades } from '@/lib/seo';

// Es torna a generar cada 5 minuts (REVALIDA_S de la plataforma), perquè el que canviï a la plataforma
// hi surti: vegeu src/app/revalida.test.ts.
export const revalidate = 300;

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return metadades({ locale, titol: t('titol'), descripcio: t('descripcio') });
}

export default async function Inici({ params }: Params) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [flota, venda, serveis, valoracio, ressenyes] = await Promise.all([
    plataforma.flota(),
    plataforma.bicisVenda(),
    plataforma.serveisTaller(),
    plataforma.valoracio(),
    plataforma.ressenyes(),
  ]);

  const tf = await getTranslations('faq');

  return (
    <>
      <main>
        <Portada valoracio={valoracio} />
        <Flota flota={flota} venda={venda} />
        <ComFunciona ambEnllac />
        <Taller />
        <Rutes bicis={bicisPerRuta(flota)} />
        <Botiga />
        <Equipament />
        <Marques />
        <Ressenyes ressenyes={ressenyes} valoracio={valoracio} />
        <Preguntes />
        <Visita />
      </main>
      <Peu />
      <DialegCita serveis={serveis} />
      <BarraBici />
      <WhatsappFlotant />
      <DadesEstructurades
        nodes={[negoci(), lloc(idioma(locale)), preguntes(PREGUNTES_PORTADA.map((c) => ({ pregunta: tf(`items.${c}.p`), resposta: tf(`items.${c}.r`) })))]}
      />
    </>
  );
}
