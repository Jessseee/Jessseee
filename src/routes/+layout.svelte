<script>
  import Navbar from '#lib/components/Navbar.svelte';
  import '#lib/styles/global.css';
  let { children } = $props();
</script>

<Navbar />

<main class="mx-auto w-[90%] transition-[width] duration-500 sm:w-[60%] md:w-[70%]">
  {@render children()}
</main>
