import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: {
    // next-intl importa «next/server» sense extensió: Vite l'ha de resoldre (src/proxy.test.ts).
    server: { deps: { inline: ['next-intl'] } },
    environment: 'node',
    globals: true,
    include: ['src/**/*.test.ts'],
  },
});
