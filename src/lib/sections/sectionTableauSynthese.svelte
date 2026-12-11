<script lang="ts">
  import { asset } from '$app/paths'
  import Icon from '#lib/components/icon.svelte'
  import SectionHeader from '#lib/components/sectionHeader.svelte'
  import type { Attachment } from 'svelte/attachments'

  const pdfUrl = asset('documents/tableau-synthese-e5.pdf')
  let preview = $state<'idle' | 'loading' | 'settled'>('idle')
  let showLoading = $state(false)
  let statusTimer: number | undefined

  function finishLoading(): void {
    window.clearTimeout(statusTimer)
    preview = 'settled'
  }

  const observeViewer: Attachment<HTMLDivElement> = (viewer) => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        preview = 'loading'
        statusTimer = window.setTimeout(() => (showLoading = true), 180)
      },
      { rootMargin: '240px 0px' },
    )
    observer.observe(viewer)

    return () => {
      observer.disconnect()
      window.clearTimeout(statusTimer)
    }
  }
</script>

{#snippet pdfPreview()}
  <object
    data={pdfUrl}
    type="application/pdf"
    title="Tableau de synthèse officiel E5 de Paul Muller"
    aria-label="Tableau de synthèse officiel E5 de Paul Muller"
    onload={finishLoading}
    onerror={finishLoading}
  >
    <p>
      Le PDF ne peut pas être affiché dans ce navigateur.
      <a href={pdfUrl} rel="external">Ouvrir le tableau de synthèse</a>.
    </p>
  </object>
{/snippet}

<section
  id="tableau-synthese"
  class="content-section section-shell"
  aria-labelledby="summary-title"
  tabindex="-1"
>
  <div class="summary-section-header">
    <SectionHeader
      id="summary-title"
      meta="Épreuve E5 | U5"
      title="Tableau de synthèse"
      description="Le document officiel réunit les réalisations professionnelles et les compétences mobilisées pendant la formation."
    />
    <div class="pdf-actions">
      <a class="button button-primary" href={pdfUrl} target="_blank" rel="external noopener noreferrer">
        Ouvrir en plein écran <Icon name="external" />
      </a>
      <a class="button button-secondary" href={pdfUrl} rel="external" download="tableau-synthese-e5.pdf">
        Télécharger le PDF
      </a>
    </div>
  </div>

  <div class="pdf-viewer" {@attach observeViewer}>
    <div class="pdf-status" role="status">
      {#if preview === 'loading' && showLoading}
        <p>Chargement de l’aperçu PDF</p>
      {/if}
    </div>
    {#if preview !== 'idle'}
      {@render pdfPreview()}
    {/if}
    <noscript>{@render pdfPreview()}</noscript>
  </div>
</section>
