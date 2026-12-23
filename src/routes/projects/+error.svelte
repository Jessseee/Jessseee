<script>
  import { resolve } from '$app/paths';
  import Fa from 'svelte-fa';
  import { faTriangleExclamation } from '@fortawesome/free-solid-svg-icons';
</script>

<div class="flex h-[calc(100vh-50px-1em)] w-full items-center justify-center">
  <div class="text-center">
    <Fa color="#ffa500ff" icon={faTriangleExclamation} size="5x" />
    <h1 class="mb-0">Error 404</h1>
    <h2 class="mt-[0.25em]">Oops, could not find that project.</h2>
    <p>
      Please return to the
      <a href={resolve('/')}>home page</a>.
    </p>
  </div>
</div>
