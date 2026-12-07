<script lang="ts">
  interface Props {
    id: string
    meta?: string
    title: string
    description?: string
  }

  let { id, meta, title, description }: Props = $props()
</script>

<header class="section-heading" data-scroll-reveal>
  <h2 {id}>{title}</h2>
  {#if meta}<p class="section-meta">{meta}</p>{/if}
  {#if description}
    <p class="section-description">{description}</p>
  {/if}
</header>
