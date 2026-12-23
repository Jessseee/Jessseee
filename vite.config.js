import slugify from './src/lib/scripts/slugify.ts';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-cloudflare';
import { mdsvex } from 'mdsvex';
import sirv from 'sirv';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
    {
      name: 'local-media',
      configureServer(server) {
        server.middlewares.use('/media', sirv('static/media', { dev: true }));
      },
    },
    mdsvex({
      extensions: ['.md'],
      plugins: [
        {
          name: 'project-containers',
          module: '#lib/projects/containers.ts',
          directives: { grid: {}, center: {} },
        },
      ],
      components: new URL('./src/lib/projects/components.ts', import.meta.url),
      smart_punctuation: true,
      heading_ids: { slug: slugify },
      import_images: false,
    }),
    sveltekit({
      adapter: adapter(),
      files: { assets: 'public' },
    }),
  ],
});
