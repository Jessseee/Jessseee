import { error } from '@sveltejs/kit';
import { projects } from '#lib/projects/index.ts';
import type { PageLoad } from './$types';

export const entries = () => projects.map(({ slug }) => ({ slug }));

export const load = (async ({ params }) => {
  const project = projects.find(({ slug }) => slug === params.slug);
  if (!project) error(404, 'Project not found');
  const { metadata, default: content } = await project.load();
  return {
    slug: `projects/${project.slug}`,
    meta: { ...metadata, url: metadata.url ? new URL(metadata.url) : null },
    content,
  };
}) satisfies PageLoad;
