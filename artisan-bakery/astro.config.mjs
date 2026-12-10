import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static Site Generation configured for Cloudflare Pages (zero Node server dependencies)
export default defineConfig({
  site: 'https://yourcompanyname.com',
  output: 'static',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    // Build-time static image optimization for Astro <Image />
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
});
