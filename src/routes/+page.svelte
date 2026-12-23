<script>
  import { resolve } from '$app/paths';
  import Typewriter from 'svelte-typewriter';
  import Button from '#lib/components/Button.svelte';
  import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
  import { faFilePen } from '@fortawesome/free-solid-svg-icons';

  import ProjectCover from '#lib/components/ProjectCover.svelte';

  let { data } = $props();
</script>

<svelte:head>
  <title>Jesse Visser</title>
</svelte:head>

<div
  id="intro"
  class="mb-[2em] [--cursor-width:3px] [--cursor-color:#2196f3] grid w-full grid-cols-12 gap-[1em] place-items-center">
  <div class="col-span-12 lg:col-span-5">
    <img
      id="profile"
      class="size-[250px] object-cover rounded-[60%_90%_80%_70%/70%_90%_60%_90%]"
      src="/media/images/profile.jpg"
      alt="That's me!" />
  </div>
  <div class="col-span-12 lg:col-span-7">
    <h1 class="mt-0 mb-[0.25em] text-[3em]">Hey, I'm Jesse</h1>
    <p class="mt-[0.25em] mb-[1.5em] max-w-[550px] text-[1.2em]">
      <Typewriter mode="loop" wordInterval={2000}>
        <span data-static>I am a</span>
        <b>Creative Technologist</b>
        <b>Software Developer</b>
        <b>Web Designer</b>
        <b>AI Engineer</b>
        <b>Game Developer</b>
        <b>Interaction Technologist</b>
        <b>Researcher</b>
      </Typewriter>
    </p>
    <div id="social-links" class="max-lg:text-center">
      <Button
        icon={faLinkedin}
        href="https://linkedin.com/in/jesse-visser-17a006171/"
        bgColor="#0e76a8"
        color="#ffffff">
        Linkedin
      </Button>
      <Button icon={faGithub} href="https://github.com/Jessseee" bgColor="#fcc300" color="#ffffff">
        Github
      </Button>
      <Button icon={faFilePen} bgColor="#916eff" color="#ffffff" href={resolve('/resume')}>
        Resume
      </Button>
    </div>
  </div>
</div>

<div id="projects" class="grid w-full grid-cols-12 gap-[1em] place-items-center">
  {#each data.projects as project (project.slug)}
    {#if !project.meta.hidden}
      <a
        href={resolve('/projects/[slug]', { slug: project.slug.slice('projects/'.length) })}
        class="group col-span-12 w-full hover:no-underline! md:col-span-6 xl:col-span-4">
        <ProjectCover {project} />
      </a>
    {/if}
  {/each}
</div>
