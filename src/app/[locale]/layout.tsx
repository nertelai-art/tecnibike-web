import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Capcalera } from '@/components/Capcalera';
import { routing } from '@/i18n/routing';
import { URL_WEB } from '@/lib/seo';
import '../globals.css';

// Una sola família amb eix d'amplada: condensada per als titulars (com el «TCNBK» del logo) i
// normal per al text.
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Només el que val per a totes. Les metadades de cada pàgina (canònica, idiomes…) les posa la pàgina amb
// `metadades` (src/lib/seo.ts): si fossin aquí, les heretarien totes.
export const metadata: Metadata = {
  metadataBase: new URL(URL_WEB),
  title: 'Tecnibike Costa Brava',
  robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
};

export const viewport: Viewport = { themeColor: '#f4f5f7' };

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    // data-scroll-behavior: Next desactiva el scroll suau mentre navega, i torna a dalt de debò.
    <html lang={locale} className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <NextIntlClientProvider>
          {/* Fora de les pàgines: si fos el primer element de cada pàgina, Next no tornaria a dalt
              en navegar perquè una capçalera fixa sempre «és a la vista». */}
          <Capcalera />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
