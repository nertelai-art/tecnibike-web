import type { NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

const idiomes = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const resposta = idiomes(request);
  // L'arrel porta cadascú al seu idioma: qui en guardi la resposta ha de saber de què depèn.
  if (resposta.headers.has('location')) resposta.headers.append('Vary', 'Accept-Language, Cookie');
  return resposta;
}

export const config = {
  // Tot menys l'API, els fitxers interns de Next i els estàtics (qualsevol cosa amb punt).
  matcher: '/((?!api|_next|_vercel|.*\\..*).*)',
};
