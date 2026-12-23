import type { Component } from 'svelte';

interface Project {
  metadata: { title: string; url?: string; hidden?: boolean; icon?: string; background?: string };
  default: Component;
}

const files = import.meta.glob<Project>('./*.md');

export const projects = Object.entries(files).map(([path, load]) => ({
  slug: path.slice(2, -3),
  load,
}));
