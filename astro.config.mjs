// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.mordwave.com',
  // React solo se usa en islas interactivas (precios); el resto del sitio es HTML estático.
  integrations: [sitemap(), react()],
  vite: {
    plugins: [tailwindcss()],
    // En desarrollo Vite no preprocesaba react-dom/client y las islas fallaban al activarse
    // ("does not provide an export named 'createRoot'"). En producción no pasa; esto lo corrige en dev.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
    },
  },
});
