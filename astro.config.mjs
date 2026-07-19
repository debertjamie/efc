import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  integrations: [],
  prefetch: true,

  vite: {
    plugins: [tailwindcss()]
  }
});