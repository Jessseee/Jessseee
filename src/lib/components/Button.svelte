<script>
  import Fa from 'svelte-fa';

  let { icon, href, bgColor = 'transparent', color = 'inherit', children } = $props();
</script>

<a
  {href}
  class="inline-block mr-[0.5em] mb-[0.5em] rounded-[0.5em] px-[1em] py-[0.5em] hover:no-underline! transition-transform duration-200 hover:scale-110"
  style="color:{color}; background-color:{bgColor}">
  <Fa {icon} fw />
  {@render children()}
</a>
