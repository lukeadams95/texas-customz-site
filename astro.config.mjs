// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://texascustomz.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
