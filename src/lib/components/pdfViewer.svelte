<script lang="ts">
  import Icon from '#lib/components/icon.svelte'
  import type { PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask, TextLayer } from 'pdfjs-dist'
  import type { Attachment } from 'svelte/attachments'
  import { on } from 'svelte/events'

  interface Props {
    src: string
    title: string
  }

  let { src, title }: Props = $props()

  const minZoom = 0.5
  const maxZoom = 2.5
  const zoomLevels = [minZoom, 0.75, 1, 1.25, 1.5, 2, maxZoom] as const

  let shouldLoad = $state(false)
  let status = $state<'idle' | 'loading' | 'ready' | 'error'>('idle')
  let showLoading = $state(false)
  let pdfDoc = $state.raw<PDFDocumentProxy | null>(null)
  let pageCount = $state(0)
  let currentPage = $state(1)
  let zoomMode = $state<'fit' | 'custom'>('fit')
  let customScale = $state(1)
  let stageWidth = $state(0)
  let basePageWidth = $state(0)
  let renderedScale = $state(1)

  let canvasEl = $state<HTMLCanvasElement | undefined>(undefined)
  let textLayerEl = $state<HTMLDivElement | undefined>(undefined)

  const effectiveScale = $derived.by(() => {
    if (zoomMode === 'custom') return customScale
    if (stageWidth > 0 && basePageWidth > 0) {
      return Math.min(2.5, Math.max(0.4, stageWidth / basePageWidth))
    }
    return 1
  })

  const zoomPercent = $derived(Math.round(effectiveScale * 100))
  const canZoomOut = $derived(effectiveScale > minZoom + 0.01)
  const canZoomIn = $derived(effectiveScale < maxZoom - 0.01)

  function zoomIn(): void {
    const next = zoomLevels.find((level) => level > effectiveScale + 0.02)
    customScale = next ?? maxZoom
    zoomMode = 'custom'
  }

  function zoomOut(): void {
    const previous = [...zoomLevels].reverse().find((level) => level < effectiveScale - 0.02)
    customScale = previous ?? minZoom
    zoomMode = 'custom'
  }

  function fitToWidth(): void {
    zoomMode = 'fit'
  }

  function previousPage(): void {
    if (currentPage > 1) currentPage -= 1
  }

  function nextPage(): void {
    if (currentPage < pageCount) currentPage += 1
  }

  function handleKeydown(event: KeyboardEvent): void {
    if (event.key === '+' || event.key === '=') {
      event.preventDefault()
      zoomIn()
    } else if (event.key === '-') {
      event.preventDefault()
      zoomOut()
    } else if (event.key === '0') {
      event.preventDefault()
      fitToWidth()
    } else if (event.key === 'ArrowLeft' && pageCount > 1) {
      event.preventDefault()
      previousPage()
    } else if (event.key === 'ArrowRight' && pageCount > 1) {
      event.preventDefault()
      nextPage()
    }
  }

  const observeViewer: Attachment<HTMLDivElement> = (viewer) => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        shouldLoad = true
      },
      { rootMargin: '240px 0px' },
    )
    observer.observe(viewer)

    return () => observer.disconnect()
  }

  const observeStage: Attachment<HTMLDivElement> = (stageInner) => {
    const observer = new ResizeObserver(([entry]) => {
      if (entry) stageWidth = entry.contentRect.width
    })
    observer.observe(stageInner)

    return () => observer.disconnect()
  }

  const bindStageKeyboard: Attachment<HTMLDivElement> = (stage) => on(stage, 'keydown', handleKeydown)

  $effect(() => {
    if (!shouldLoad) return

    let cancelled = false
    let loadingTask: PDFDocumentLoadingTask | null = null
    status = 'loading'
    showLoading = false
    const timer = window.setTimeout(() => {
      if (!cancelled) showLoading = true
    }, 180)

    void (async () => {
      try {
        const [pdfjs, workerModule] = await Promise.all([
          import('pdfjs-dist'),
          import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
        ])
        if (cancelled) return

        pdfjs.GlobalWorkerOptions.workerSrc = workerModule.default
        loadingTask = pdfjs.getDocument({ url: src })
        const doc = await loadingTask.promise
        if (cancelled) {
          await loadingTask.destroy()
          return
        }

        const firstPage = await doc.getPage(1)
        const baseViewport = firstPage.getViewport({ scale: 1 })
        if (cancelled) {
          await loadingTask.destroy()
          return
        }

        pageCount = doc.numPages
        currentPage = 1
        basePageWidth = baseViewport.width
        pdfDoc = doc
        status = 'ready'
      } catch (err) {
        if (cancelled) return
        console.error(err)
        status = 'error'
      } finally {
        window.clearTimeout(timer)
      }
    })()

    return () => {
      cancelled = true
      window.clearTimeout(timer)
      void loadingTask?.destroy()
      pdfDoc = null
    }
  })

  $effect(() => {
    const doc = pdfDoc
    const pageNumber = currentPage
    const scale = effectiveScale
    const canvas = canvasEl
    const textContainer = textLayerEl
    if (!doc || !canvas || !textContainer || !(scale > 0)) return

    let cancelled = false
    let renderTask: RenderTask | null = null
    let textLayer: TextLayer | null = null

    void (async () => {
      try {
        const page = await doc.getPage(pageNumber)
        if (cancelled) return

        const viewport = page.getViewport({ scale })
        const outputScale = Math.min(window.devicePixelRatio || 1, 2.5)
        canvas.width = Math.floor(viewport.width * outputScale)
        canvas.height = Math.floor(viewport.height * outputScale)
        canvas.style.width = `${Math.floor(viewport.width)}px`
        canvas.style.height = `${Math.floor(viewport.height)}px`

        const context = canvas.getContext('2d')
        if (!context) return

        renderTask = page.render({
          canvasContext: context,
          canvas,
          viewport,
          transform: outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : undefined,
        })
        await renderTask.promise
        if (cancelled) return

        renderedScale = scale
        textContainer.replaceChildren()
        const { TextLayer } = await import('pdfjs-dist')
        if (cancelled) return

        textLayer = new TextLayer({
          textContentSource: page.streamTextContent(),
          container: textContainer,
          viewport,
        })
        await textLayer.render()
      } catch (err) {
        if (
          cancelled ||
          (err instanceof Error &&
            (err.name === 'RenderingCancelledException' || err.name === 'AbortException'))
        ) {
          return
        }
        console.error(err)
        status = 'error'
      }
    })()

    return () => {
      cancelled = true
      renderTask?.cancel()
      textLayer?.cancel()
    }
  })
</script>

<div class="pdf-viewer" {@attach observeViewer}>
  <div class="pdf-toolbar" role="toolbar" aria-label="Contrôles du lecteur PDF">
    <div class="pdf-toolbar-group">
      {#if pageCount > 1}
        <button
          class="pdf-tool-button"
          type="button"
          aria-label="Page précédente"
          disabled={currentPage <= 1}
          onclick={previousPage}
        >
          <Icon name="chevron-left" />
        </button>
        <span class="pdf-toolbar-value">Page {currentPage} / {pageCount}</span>
        <button
          class="pdf-tool-button"
          type="button"
          aria-label="Page suivante"
          disabled={currentPage >= pageCount}
          onclick={nextPage}
        >
          <Icon name="chevron-right" />
        </button>
      {:else if pageCount === 1}
        <span class="pdf-toolbar-value">1 page</span>
      {:else}
        <span class="pdf-toolbar-value">Aperçu PDF</span>
      {/if}
    </div>

    <div class="pdf-toolbar-group">
      <button
        class="pdf-tool-button"
        type="button"
        aria-label="Zoom arrière"
        disabled={status !== 'ready' || !canZoomOut}
        onclick={zoomOut}
      >
        <Icon name="zoom-out" />
      </button>
      <span class="pdf-toolbar-value" aria-live="off">{zoomPercent} %</span>
      <button
        class="pdf-tool-button"
        type="button"
        aria-label="Zoom avant"
        disabled={status !== 'ready' || !canZoomIn}
        onclick={zoomIn}
      >
        <Icon name="zoom-in" />
      </button>
      <button
        class="pdf-tool-button pdf-fit-button"
        type="button"
        aria-pressed={zoomMode === 'fit'}
        disabled={status !== 'ready'}
        onclick={fitToWidth}
      >
        <Icon name="fit-width" />
        <span>Ajuster</span>
      </button>
    </div>
  </div>

  <div class="pdf-viewport">
    <div class="pdf-status" role="status">
      {#if status === 'loading' && showLoading}
        <p>Chargement de l’aperçu PDF</p>
      {/if}
    </div>

    <!-- svelte-ignore a11y_no_noninteractive_tabindex -- Scrollable document stage supports keyboard zoom and page navigation. -->
    <div class="pdf-stage" tabindex="0" role="region" aria-label={title} {@attach bindStageKeyboard}>
      <div class="pdf-stage-inner" {@attach observeStage}>
        {#if status === 'error'}
          <div class="pdf-error">
            <p>
              Impossible de charger l’aperçu PDF dans cette fenêtre.
              <a href={src} target="_blank" rel="external noopener noreferrer">Ouvrir le document</a>.
            </p>
          </div>
        {:else if status === 'ready'}
          <div class="pdf-page" style:--total-scale-factor={renderedScale}>
            <canvas bind:this={canvasEl}></canvas>
            <div class="pdf-text-layer textLayer" bind:this={textLayerEl}></div>
          </div>
        {/if}
      </div>

      <noscript>
        <object data={src} type="application/pdf" {title} aria-label={title}>
          <p>
            Le PDF ne peut pas être affiché dans ce navigateur.
            <a href={src} rel="external">Ouvrir le tableau de synthèse</a>.
          </p>
        </object>
      </noscript>
    </div>
  </div>
</div>
