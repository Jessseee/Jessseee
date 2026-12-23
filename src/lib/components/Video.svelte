<script lang="ts">
  import { fade } from 'svelte/transition';
  import Fa from 'svelte-fa';
  import { faPlayCircle, faVideoSlash } from '@fortawesome/free-solid-svg-icons';

  let video: HTMLVideoElement;
  let button: HTMLSpanElement;

  function toggleVideoPlaying() {
    if (videoError) return;
    if (video.paused) {
      video.play();
      button.style.display = 'none';
    } else {
      video.pause();
      button.style.display = 'block';
    }
  }

  let videoError = $state(false);
  function disableVideo() {
    videoError = true;
  }

  let { src, alt }: { src: string; alt: string } = $props();
</script>

<span class="relative block" in:fade>
  <button
    aria-label={alt}
    onclick={toggleVideoPlaying}
    class="absolute inset-0 z-[1] flex size-full items-center justify-center border-none bg-transparent text-white transition-transform duration-200 {videoError
      ? ''
      : 'cursor-pointer hover:scale-110'}">
    <span bind:this={button} aria-hidden="true" class="text-center">
      <Fa class="play-button" icon={videoError ? faVideoSlash : faPlayCircle} size="4x" />
      {#if videoError}
        <span class="block">Sorry, this video seems to be unavailable</span>
      {/if}
    </span>
  </button>
  <video
    class="w-full h-auto rounded-[1em] indent-[1em] text-[0.8em] bg-black"
    loop
    bind:this={video}>
    <source {src} type="video/mp4" onerror={disableVideo} />
  </video>
</span>
