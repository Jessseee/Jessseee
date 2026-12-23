<script>
  let { text } = $props();

  const textLength = $derived(text.length + 1);
</script>

<div class="mb-2 text-center">
  <div
    class="inline-block h-[2px] mb-[0.4rem] bg-[#555]"
    style:width="calc(50% - {textLength / 2}rem)">
  </div>
  <h2 class="inline-block ml-3 mr-2">{text}</h2>
  <div
    class="inline-block h-[2px] mb-[0.4rem] bg-[#555]"
    style:width="calc(50% - {textLength / 2}rem)">
  </div>
</div>
