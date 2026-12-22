import { llms } from '@/lib/llms';
import { plataforma } from '@/lib/plataforma';

export const revalidate = 300;

export async function GET() {
  return new Response(llms(await plataforma.flota()), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
