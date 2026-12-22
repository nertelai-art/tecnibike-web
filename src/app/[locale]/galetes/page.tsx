import type { Metadata } from 'next';
import { getFormatter, getTranslations, setRequestLocale } from 'next-intl/server';
import { Peu } from '@/components/Seccions';
import { TextLegal } from '@/components/TextLegal';
import { ACTUALITZAT_LEGAL, SECCIONS_GALETES } from '@/content/legal';
import { idioma, metadades } from '@/lib/seo';

// El text és a `src/content/legal.ts` (9-12-2026). Substitueix la pàgina de la web antiga.

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const [t, ts] = await Promise.all([getTranslations({ locale, namespace: 'galetesPagina' }), getTranslations({ locale, namespace: 'seo' })]);
  return metadades({ locale, cami: '/galetes', titol: `${t('titol')} · Tecnibike`, descripcio: ts('legalDescripcio', { titol: t('titol') }) });
}

export default async function Galetes({ params }: Params) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tp, format] = await Promise.all([getTranslations('galetesPagina'), getTranslations('privacitatPagina'), getFormatter()]);
  return (
    <>
      <TextLegal
        titol={t('titol')}
        tornar={tp('tornar')}
        actualitzada={tp('actualitzada', { data: format.dateTime(new Date(`${ACTUALITZAT_LEGAL}T12:00:00Z`), { dateStyle: 'long' }) })}
        seccions={SECCIONS_GALETES[idioma(locale)]}
      />
      <Peu />
    </>
  );
}
