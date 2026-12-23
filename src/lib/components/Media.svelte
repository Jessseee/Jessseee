<script>
  import { fade } from 'svelte/transition';
  import Video from '#lib/components/Video.svelte';

  let { src, alt } = $props();
</script>

{#if src.endsWith('.mp4')}
  <Video {src} {alt} />
{:else}
  <img class="w-full h-auto rounded-[1em] indent-[1em] text-[0.8em]" in:fade {src} {alt} />
{/if}
