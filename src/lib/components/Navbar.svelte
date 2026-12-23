<script lang="ts">
  import { resolve } from '$app/paths';
  import Fa from 'svelte-fa';
  import { getCookie, setCookie } from '#lib/scripts/cookies.ts';
  import { fade } from 'svelte/transition';
  import { faCloudMoon, faCloudSun } from '@fortawesome/free-solid-svg-icons';
  import { onMount } from 'svelte';

  let theme = $state('light');

  onMount(() => {
    theme = getCookie('theme') || 'light';
    if (theme === 'dark') window.document.body.classList.add('dark');
  });

  function toggleTheme() {
    if (theme === 'light') {
      window.document.body.classList.add('dark');
      theme = 'dark';
    } else {
      window.document.body.classList.remove('dark');
      theme = 'light';
    }
    setCookie('theme', theme, 360);
  }
</script>

<nav
  class="sticky top-0 z-[1] h-[3.5em] bg-paper transition-[margin-bottom] duration-200 dark:bg-night sm:-mb-[1em] sm:bg-transparent dark:sm:bg-transparent">
  <a
    href={resolve('/')}
    id="logo"
    class="ml-[1em] inline-block w-[4em] transition-transform duration-200 hover:scale-110">
    <img
      class="w-full h-auto rounded-[1em] indent-[1em] text-[0.8em]"
      src="/media/images/logo.png"
      alt="website logo"
      aria-hidden="true" />
  </a>

  <button
    id="theme-toggle"
    aria-label="Toggle dark mode"
    class="float-right m-[1.5em] cursor-pointer border-none bg-transparent dark:text-white transition-transform duration-200 hover:scale-110"
    onclick={toggleTheme}>
    {#if theme === 'dark'}
      <span in:fade>
        <Fa icon={faCloudSun} size="1.5x" />
      </span>
    {:else}
      <span in:fade>
        <Fa icon={faCloudMoon} size="1.5x" />
      </span>
    {/if}
  </button>
</nav>
