import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { sidebar } from './src/config/sidebar';

export default defineConfig({
  site: 'https://tacenva.github.io',
  integrations: [
    starlight({
      title: 'Tacenva',
      description: 'Documentation for the Tacenva ecosystem.',
      sidebar,
      routeMiddleware: './src/config/routeData.ts',
      pagefind: false,
    }),
  ],
});