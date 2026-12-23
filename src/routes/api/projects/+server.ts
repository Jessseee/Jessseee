import { projects } from '#lib/projects/index.ts';
import { json } from '@sveltejs/kit';

export const prerender = true;

export const GET = async () => {
  const entries = await Promise.all(
    projects.map(async ({ slug, load }) => ({
      slug: `projects/${slug}`,
      meta: (await load()).metadata,
    }))
  );
  return json(entries);
};
