<script lang="ts">
  import { fade } from 'svelte/transition';

  let {
    project,
    banner = false,
  }: {
    project: { slug: string; meta: { title: string; icon?: string; background?: string } };
    banner?: boolean;
  } = $props();
</script>

<div
  role="img"
  aria-label={project.meta.title}
  class={[
    'relative grid w-full overflow-hidden rounded-[1em]',
    banner
      ? 'h-[20vh] min-h-[300px] transition-[height] duration-200'
      : 'aspect-video transition-transform duration-200 group-hover:scale-105',
    project.meta.icon && 'bg-slate-950 text-white [container-type:inline-size]',
  ]}
  in:fade>
  {#if project.meta.icon}
    {#if project.meta.background}
      <img
        class="absolute inset-0 h-full w-full object-cover object-[center_45%] opacity-40"
        src={project.meta.background}
        alt="" />
    {/if}
    <span
      class="relative flex items-center justify-center gap-[0.4em] text-[min(6.75cqw,3.5rem)] font-semibold tracking-tight">
      <img
        class={[
          'size-[2em] object-contain',
          project.meta.icon.endsWith('.svg')
            ? 'brightness-0 invert'
            : '[image-rendering:pixelated]',
        ]}
        src={project.meta.icon}
        alt="" />
      {project.meta.title}
    </span>
  {:else}
    <img
      class="h-full min-h-0 w-full object-cover"
      src="/media/images/{project.slug}/cover.png"
      alt="" />
  {/if}
</div>
