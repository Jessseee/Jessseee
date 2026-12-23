import { bindings, defineConfig } from 'cf/config';

export default defineConfig(() => ({
  worker: {
    name: 'jessseee',
    compatibilityDate: '2024-09-23',
    compatibilityFlags: ['nodejs_compat'],
    env: { MEDIA: bindings.r2({ name: 'portfolio' }) },
  },
}));
