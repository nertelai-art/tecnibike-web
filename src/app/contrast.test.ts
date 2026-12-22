import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// El text secundari s'ha de llegir sobre tots els fons clars de la web (WCAG AA: 4,5:1).
const css = readFileSync(join(process.cwd(), 'src/app/globals.css'), 'utf8');
const color = (nom: string) => css.match(new RegExp(`--${nom}: (#[0-9a-f]{6})`))![1]!;

function lluminositat(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [clar, fosc] = [lluminositat(a), lluminositat(b)].sort((x, y) => y - x) as [number, number];
  return (clar + 0.05) / (fosc + 0.05);
}

describe('contrast', () => {
  it.each(['tinta', 'tinta-2', 'tinta-3', 'blau-fosc', 'taronja-fosc'].flatMap((t) => ['blanc', 'escenari', 'escenari-2'].map((f) => [t, f])))('%s sobre %s', (text, fons) => {
    expect(contrast(color(text), color(fons))).toBeGreaterThanOrEqual(4.5);
  });
});
