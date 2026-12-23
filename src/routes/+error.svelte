<script>
  import { resolve } from '$app/paths';
  import Fa from 'svelte-fa';
  import { page } from '$app/state';
  import { faTriangleExclamation } from '@fortawesome/free-solid-svg-icons';
</script>

<div class="flex h-[calc(100vh-4.5em)] w-full items-center justify-center">
  <div class="text-center">
    <Fa color="#ffa500ff" icon={faTriangleExclamation} size="5x" />
    <h1 class="mb-0">Error {page.status}</h1>
    {#if page.status === 404}
      <h2 class="mt-[0.25em]">Oops, that page does not exist.</h2>
    {:else}
      <h2 class="mt-[0.25em]">{page.error?.message ?? 'Something went wrong'}</h2>
    {/if}
    <p>
      Please return to the
      <a href={resolve('/')}>home page</a>.
    </p>
  </div>
</div>
