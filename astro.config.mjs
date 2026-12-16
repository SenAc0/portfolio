// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // 'constrained' hace que las imágenes generen srcset: el navegador baja el
  // tamaño que corresponde a su pantalla en vez del original. Sin esto, una
  // captura de 3120px se sirve completa aunque se muestre a 1152px.
  image: {
    layout: 'constrained',
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()]
  }
});