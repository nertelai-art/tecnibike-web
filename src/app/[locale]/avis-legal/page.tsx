import type { Metadata } from 'next';
import { getFormatter, getTranslations, setRequestLocale } from 'next-intl/server';
import { Peu } from '@/components/Seccions';
import { TextLegal } from '@/components/TextLegal';
import { ACTUALITZAT_LEGAL, SECCIONS_AVIS_LEGAL } from '@/content/legal';
import { routing, type Locale } from '@/i18n/routing';

// El text és a `src/content/legal.ts` (9-12-2026). Substitueix la pàgina de la web antiga.

type Params = { params: Promise<{ locale: string }> };

const idioma = (locale: string): Locale => (routing.locales as readonly string[]).includes(locale) ? (locale as Locale) : routing.defaultLocale;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'avisLegalPagina' });
  return { title: `${t('titol')} · Tecnibike` };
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
