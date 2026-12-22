import type { Metadata } from 'next';
import { getFormatter, getTranslations, setRequestLocale } from 'next-intl/server';
import { Peu } from '@/components/Seccions';
import { TextLegal } from '@/components/TextLegal';
import { ACTUALITZAT_LEGAL, SECCIONS_AVIS_LEGAL } from '@/content/legal';
import { idioma, metadades } from '@/lib/seo';

// El text és a `src/content/legal.ts` (9-12-2026). Substitueix la pàgina de la web antiga.

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const [t, ts] = await Promise.all([getTranslations({ locale, namespace: 'avisLegalPagina' }), getTranslations({ locale, namespace: 'seo' })]);
  return metadades({ locale, cami: '/avis-legal', titol: `${t('titol')} · Tecnibike`, descripcio: ts('legalDescripcio', { titol: t('titol') }) });
}

export default async function AvisLegal({ params }: Params) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tp, format] = await Promise.all([getTranslations('avisLegalPagina'), getTranslations('privacitatPagina'), getFormatter()]);
  return (
    <>
      <TextLegal
        titol={t('titol')}
        tornar={tp('tornar')}
        actualitzada={tp('actualitzada', { data: format.dateTime(new Date(`${ACTUALITZAT_LEGAL}T12:00:00Z`), { dateStyle: 'long' }) })}
        seccions={SECCIONS_AVIS_LEGAL[idioma(locale)]}
      />
      <Peu />
    </>
  );
}
