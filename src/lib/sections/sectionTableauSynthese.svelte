<script lang="ts">
  import { asset } from '$app/paths'
  import Icon from '#lib/components/icon.svelte'
  import PdfViewer from '#lib/components/pdfViewer.svelte'
  import SectionHeader from '#lib/components/sectionHeader.svelte'

  const pdfUrl = asset('documents/tableau-synthese-e5.pdf')
</script>

<section
  id="tableau-synthese"
  class="content-section section-shell"
  aria-labelledby="summary-title"
  tabindex="-1"
>
  <div class="summary-section-header">
    <SectionHeader
      id="summary-title"
      meta="Épreuve E5 | Réalisations professionnelles"
      title="Tableau de synthèse des réalisations professionnelles "
      description="Le document officiel réunit les réalisations professionnelles et les compétences mobilisées pendant la formation."
    />
    <div class="pdf-actions">
      <a class="button button-primary" href={pdfUrl} target="_blank" rel="external noopener noreferrer">
        Ouvrir en plein écran <Icon name="external" />
      </a>
      <a class="button button-secondary" href={pdfUrl} rel="external" download="tableau-synthese-e5.pdf">
        <Icon name="pdf" /> Télécharger le PDF
      </a>
    </div>
  </div>

  <PdfViewer src={pdfUrl} title="Tableau de synthèse officiel E5 de Paul Muller" />
</section>
