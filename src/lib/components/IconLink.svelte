<script>
  import Fa from 'svelte-fa';

  let { icon, href, bgColor = 'transparent', color = 'inherit', children } = $props();
</script>

<span class="rounded-[0.5em] px-[0.75em] py-[0.2em]" style:background-color={bgColor}>
  <a {href} class="whitespace-nowrap" style:color>
    <Fa {icon} fw />
    {@render children()}
  </a>
</span>
