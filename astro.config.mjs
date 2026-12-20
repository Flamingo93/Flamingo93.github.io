import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://flamingo93.github.io',
  trailingSlash: 'always',
  markdown: {
    shikiConfig: {
      theme: 'github-light',
    },
  },
});
