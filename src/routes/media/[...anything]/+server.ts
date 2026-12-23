import type { RequestHandler } from './$types';
import { env } from 'cloudflare:workers';

export const GET: RequestHandler = async ({ url }) => {
  const path = url.pathname.replace('/media/', '');
  if (
    path.startsWith('images/projects/ecomoni/') &&
    path !== 'images/projects/ecomoni/cover.png' &&
    path !== 'images/projects/ecomoni/nestmoni.gif'
  ) {
    return new Response(null, { status: 404 });
  }
  const file = await env.MEDIA.get(path);
  if (!file) {
    return new Response(null, { status: 404 });
  }
  return new Response(file.body as unknown as ReadableStream<Uint8Array>, {
    headers: { 'Content-Type': file.httpMetadata?.contentType ?? 'application/octet-stream' },
  });
};
