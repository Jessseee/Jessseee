<script lang="ts">
  import { afterNavigate } from '$app/navigation';
  import { fly } from 'svelte/transition';
  import { faGithub } from '@fortawesome/free-brands-svg-icons';
  import { faGlobe } from '@fortawesome/free-solid-svg-icons';
  import IconLink from '#lib/components/IconLink.svelte';

  import ProjectCover from '#lib/components/ProjectCover.svelte';

  let { data } = $props();

  let article: HTMLDivElement;
  let headings = $state<{ text: string; depth: number; id: string }[]>([]);
  afterNavigate(() => {
    headings = Array.from(article.querySelectorAll('h1, h2, h3, h4, h5'), (el) => ({
      text: el.textContent ?? '',
      depth: Number(el.tagName[1]),
      id: el.id,
    }));
  });
</script>

<svelte:head>
  <title>Jesse Visser | {data.meta.title}</title>
</svelte:head>

<ProjectCover project={data} banner />

{#if data.meta.url}
  <div class="mt-3 text-right leading-loose">
    Check out <b>{data.meta.title}</b> on
    {#if data.meta.url.hostname === 'github.com'}
      <IconLink icon={faGithub} bgColor="#fcc300" color="#ffffff" href={data.meta.url.href}>
        Github
      </IconLink>
    {:else}
      <IconLink icon={faGlobe} bgColor="#4682b4ff" color="#ffffff" href={data.meta.url.href}>
        {data.meta.url.hostname}
      </IconLink>
    {/if}
  </div>
{/if}

{#if headings.length > 0}
  <nav
    aria-label="Table of contents"
    class="pt-[1.5em] xl:fixed xl:bottom-[2em] xl:left-[1em] xl:max-h-[calc(100dvh-7em)] xl:w-[calc(50vw-325px-3em)] xl:overflow-y-auto"
    in:fly={{ y: headings.length * 10, duration: 500 }}>
    <ul class="m-0 list-none p-0 leading-[1.5em]">
      {#each headings as heading (heading.id)}
        <li style:padding-left={`${Math.max(0, heading.depth - 2)}em`}>
          <a href="#{heading.id}" class:font-semibold={heading.depth === 2}>{heading.text}</a>
        </li>
      {/each}
    </ul>
  </nav>
{/if}

<div
  bind:this={article}
  class="mx-auto mb-[2em] max-w-[650px] text-justify [&_:is(h2,h3)]:scroll-mt-[4em] [&_blockquote]:ml-[1em] [&_blockquote]:border-l-[5px] [&_blockquote]:[border-left-style:solid] [&_blockquote]:border-link [&_blockquote]:pl-[1em] [&_blockquote]:italic">
  <data.content />
</div>
