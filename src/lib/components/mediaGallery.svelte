<script lang="ts">
  import { asset } from '$app/paths'
  import Icon from '#lib/components/icon.svelte'
  import type { GalleryMedia } from '#lib/types/models.js'

  let { items }: { items: GalleryMedia[] } = $props()

  const previewWidth = 800

  let dialog: HTMLDialogElement
  let closeButton = $state<HTMLButtonElement>()
  let open = $state(false)
  let currentIndex = $state(0)
  const current = $derived(items[currentIndex])

  function previewHeight(item: GalleryMedia): number {
    return Math.round((previewWidth * item.height) / item.width)
  }

  function srcset(item: GalleryMedia): string {
    return `${asset(item.preview)} ${previewWidth}w, ${asset(item.large)} ${item.largeWidth}w`
  }

  function openAt(index: number): void {
    currentIndex = index
    dialog.showModal()
    open = true
    closeButton?.focus()
  }

  function close(): void {
    dialog.close()
  }

  function previous(): void {
    currentIndex = (currentIndex - 1 + items.length) % items.length
  }

  function next(): void {
    currentIndex = (currentIndex + 1) % items.length
  }

  function handleKeydown(event: KeyboardEvent): void {
    if (event.target instanceof HTMLVideoElement) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      previous()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      next()
    }
  }
</script>

<ul class="gallery-grid">
  {#each items as item, index (item.id)}
    <li data-scroll-reveal>
      <figure class="gallery-item">
        <button
          class="gallery-trigger"
          type="button"
          aria-haspopup="dialog"
          aria-controls="gallery-lightbox"
          onclick={() => openAt(index)}
        >
          <img
            src={asset(item.preview)}
            srcset={srcset(item)}
            sizes="(max-width: 600px) calc(100vw - 40px), 340px"
            alt=""
            width={previewWidth}
            height={previewHeight(item)}
            loading="lazy"
            decoding="async"
          />
          <span class="visually-hidden">
            Agrandir la photo : {item.title}
          </span>
        </button>
        <figcaption>
          <strong>{item.title}</strong>
        </figcaption>
      </figure>
    </li>
  {/each}
</ul>

<dialog
  id="gallery-lightbox"
  bind:this={dialog}
  class="lightbox"
  closedby="any"
  aria-labelledby="lightbox-title"
  onclose={() => (open = false)}
  onkeydown={handleKeydown}
>
  {#if current}
    <div class="lightbox-toolbar">
      <div class="lightbox-toolbar-group">
        <button class="lightbox-control" type="button" aria-label="Photo précédente" onclick={previous}>
          <Icon name="chevron-left" />
        </button>
        <span class="lightbox-counter">{currentIndex + 1} / {items.length}</span>
        <button class="lightbox-control" type="button" aria-label="Photo suivante" onclick={next}>
          <Icon name="chevron-right" />
        </button>
      </div>
      <div class="lightbox-toolbar-group">
        <a class="lightbox-control" href={asset(current.src)} target="_blank" rel="noopener noreferrer">
          <Icon name="external" />
          <span class="lightbox-control-label">Ouvrir l’original</span>
        </a>
        <button
          bind:this={closeButton}
          class="lightbox-control"
          type="button"
          aria-label="Fermer la galerie"
          onclick={close}
        >
          <Icon name="close" />
        </button>
      </div>
    </div>

    <div class="lightbox-stage">
      {#if open}
        {#key current.id}
          <img
            class="lightbox-media"
            src={asset(current.large)}
            srcset={srcset(current)}
            sizes="(max-width: 1328px) calc(100vw - 48px), 1280px"
            alt={current.title}
            width={current.width}
            height={current.height}
            aria-describedby="lightbox-description"
          />
        {/key}
      {/if}
    </div>

    <div class="lightbox-caption">
      <h2 id="lightbox-title">{current.title}</h2>
      <p id="lightbox-description">{current.description}</p>
    </div>
  {/if}
</dialog>
