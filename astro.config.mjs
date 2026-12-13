import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://quocphien90.github.io',
  vite: { plugins: [tailwindcss()] },
});
