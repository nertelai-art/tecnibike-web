import { graf } from '@/lib/dades-estructurades';

/** El JSON-LD d'una pàgina (vegeu src/lib/dades-estructurades.ts). Un per pàgina. */
export function DadesEstructurades({ nodes }: { nodes: Parameters<typeof graf>[0] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graf(nodes) }} />;
}
