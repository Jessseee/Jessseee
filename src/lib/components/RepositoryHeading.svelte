<script lang="ts">
  import { faGithub } from '@fortawesome/free-brands-svg-icons';
  import Fa from 'svelte-fa';
  import slugify from '../scripts/slugify.ts';
  import ProjectLink from './ProjectLink.svelte';

  let { title, repo }: { title: string; repo: string } = $props();
</script>

<header
  class="mt-10 flex flex-wrap items-center justify-between gap-3 border-t-2 border-solid border-x-0 border-b-0 border-link/40 pt-5 text-left">
  <h2 class="m-0" id={slugify(title)}>{title}</h2>
  <ProjectLink
    href="https://github.com/Jessseee/{repo}"
    aria-label="View {repo} on GitHub"
    class="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-3 py-2 text-sm font-semibold text-white! no-underline transition-colors hover:bg-slate-800 focus-visible:outline-offset-4 dark:bg-white dark:text-slate-950! dark:hover:bg-slate-200">
    <Fa icon={faGithub} size="lg" />
    View on GitHub
  </ProjectLink>
</header>
