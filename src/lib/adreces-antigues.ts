// Les pàgines de la web antiga de Tecnibike (WordPress, en castellà: el sitemap de tecnibike.es del
// 9-12-2026), redirigides a la seva equivalent quan el domini passa a aquesta web. Els articles de mostra
// del blog de WordPress («hola-mundo», «blog-post-title-N») no s'hi posen: no eren contingut de debò.
// Les fa servir next.config.ts. Una adreça amb barra final (/contacto/) arriba aquí sense, perquè Next
// ja la treu abans.

export type Redireccio = { source: string; destination: string; permanent: true };

export const REDIRECCIONS_WEB_ANTIGA: Redireccio[] = [
  { source: '/nosotros', destination: '/es', permanent: true },
  { source: '/contacto', destination: '/es#visita', permanent: true },
  { source: '/alquiler-de-bicis', destination: '/es/lloguer', permanent: true },
  { source: '/aviso-legal', destination: '/es/avis-legal', permanent: true },
  { source: '/politica-de-privacidad', destination: '/es/privacitat', permanent: true },
  { source: '/politica-de-cookies', destination: '/es/galetes', permanent: true },
];
