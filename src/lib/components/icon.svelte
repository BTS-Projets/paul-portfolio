<script lang="ts">
  type IconName =
    'external' | 'menu' | 'close' | 'zoom-in' | 'zoom-out' | 'chevron-left' | 'chevron-right' | 'fit-width'

  let { name }: { name: IconName } = $props()
</script>

<svg
  class="icon"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.5"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  {#if name === 'external'}
    <path d="M7 17 17 7M7 7h10v10" />
  {:else if name === 'menu'}
    <path d="M4 6h16M4 12h16M4 18h16" />
  {:else if name === 'close'}
    <path d="m18 6-12 12M6 6l12 12" />
  {:else if name === 'zoom-in'}
    <path d="M12 5v14M5 12h14" />
  {:else if name === 'zoom-out'}
    <path d="M5 12h14" />
  {:else if name === 'chevron-left'}
    <path d="m15 18-6-6 6-6" />
  {:else if name === 'chevron-right'}
    <path d="m9 6 6 6-6 6" />
  {:else}
    <path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4M8 12h8" />
  {/if}
</svg>
