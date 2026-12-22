import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import maplibre from 'maplibre-gl/package.json' with { type: 'json' };
import { REDIRECCIONS_WEB_ANTIGA } from './src/lib/adreces-antigues';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // La versió de MapLibre, per trobar la còpia del seu worker a public/vendor.
  env: { NEXT_PUBLIC_MAPLIBRE_VERSION: maplibre.version },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // Les fotos del catàleg al magatzem públic de la plataforma (vegeu src/lib/imatges.ts).
    remotePatterns: [{ protocol: 'https', hostname: '*.supabase.co', pathname: '/storage/v1/object/public/**' }],
  },
  async headers() {
    // Els vídeos i les imatges de public/ no porten empremta al nom: un dia de memòria al navegador, i un mes
    // més servint la vella mentre es demana la nova. Abans es tornaven a comprovar a cada visita.
    const estatics = [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=2592000' }];
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/video/:path*', headers: estatics },
      { source: '/img/:path*', headers: estatics },
    ];
  },
  // Les pàgines de la web antiga de tecnibike.es, cap a les noves (vegeu src/lib/adreces-antigues.ts).
  async redirects() {
    return REDIRECCIONS_WEB_ANTIGA;
  },
};

export default createNextIntlPlugin('./src/i18n/request.ts')(nextConfig);
