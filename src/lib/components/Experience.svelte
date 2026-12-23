<script lang="ts">
  const tagColors: { [key: string]: string } = {
    PHP: '#4d588e',
    JavaScript: 'hsl(54, 83%, 53%)',
    Java: '#f0931c',
    Python: '#366c9c',
    AWS: '#ff9800',
    AI: '#213f6c',
  };

  interface ExperienceProps {
    logo: string;
    title: string;
    company: string;
    duration: string;
    description: string;
    link?: string;
    tags?: string[];
  }

  let {
    logo,
    title,
    company,
    duration,
    description,
    link,
    tags = [],
    ...restProps
  }: ExperienceProps & { [key: string]: any } = $props(); // eslint-disable-line @typescript-eslint/no-explicit-any
</script>

<div class="grid w-full grid-cols-12 gap-[1em] items-start justify-items-end {restProps.class}">
  <div class="col-span-1 md:col-span-3">
    <a href={link} target="_blank">
      <img class="size-[50px] rounded-[1em] bg-paper p-2 text-[0.8em]" src={logo} alt="" />
    </a>
  </div>
  <div class="col-span-10 md:col-span-8">
    <h3 class="mt-0 mb-0">
      {title} <span class="text-[#aaa]">@</span>
      <a class="text-inherit whitespace-nowrap" href={link} target="_blank">{company}</a>
    </h3>
    <p class="mt-1 font-semibold text-[#999]">{duration}</p>
    <p>{description}</p>
    <div>
      {#each tags as tag (tag)}
        <span
          class="inline-block mr-3 mb-2 rounded-2xl bg-[#2196f3] px-6 py-[0.15rem] font-semibold whitespace-nowrap text-white"
          style:background-color={tagColors[tag]}>
          {tag}
        </span>
      {/each}
    </div>
  </div>
</div>
