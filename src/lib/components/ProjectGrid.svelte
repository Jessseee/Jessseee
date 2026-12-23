<script lang="ts">
  import type { Snippet } from 'svelte';

  let { children, class: classes }: { children: Snippet; class?: string } = $props();
</script>

<div class={['grid gap-[1em] text-center md:grid-cols-2 [&>p]:m-0', classes]}>
  {@render children()}
</div>
