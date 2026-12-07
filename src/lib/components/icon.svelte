<script lang="ts">
  let { name }: { name: 'external' | 'menu' | 'close' } = $props()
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
  {:else}
    <path d="m18 6-12 12M6 6l12 12" />
  {/if}
</svg>
