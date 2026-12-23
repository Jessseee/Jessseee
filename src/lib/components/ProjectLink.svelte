<script lang="ts">
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  let { href, children, ...attributes }: HTMLAnchorAttributes = $props();
  const external = $derived(/^https?:\/\//i.test(href ?? ''));
</script>

<a
  {...attributes}
  {href}
  target={external ? '_blank' : undefined}
  rel={external ? 'noreferrer' : undefined}>
  {@render children?.()}
</a>
