declare module 'cloudflare:workers' {
  export const env: { MEDIA: import('@cloudflare/workers-types').R2Bucket };
}
