// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://e-portfolio-website-five.vercel.app',
  integrations: [mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
});
