<script lang="ts">
  import { resolve } from '$app/paths'
  import Footer from '#lib/components/footer.svelte'
  import Icon from '#lib/components/icon.svelte'
  import MediaGallery from '#lib/components/mediaGallery.svelte'
  import Sidebar from '#lib/components/sidebar.svelte'
  import { experiences } from '#lib/data/experiences.js'
  import { stageGallery } from '#lib/data/galerieStage.js'
  import { observeScrollReveal } from '#lib/scrollReveal.js'
  import { gallerySeo, seo } from '#lib/seo.js'

  const stage = experiences.find(({ id }) => id === 'stage-bp2i-2026')
</script>

<svelte:head>
  <title>{gallerySeo.title}</title>
  <meta name="description" content={gallerySeo.description} />
  <meta name="theme-color" content={seo.accentColor} />
  <meta property="og:site_name" content="Carnet de développement" />
  <meta property="og:title" content={gallerySeo.title} />
  <meta property="og:description" content={gallerySeo.description} />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="fr_FR" />
  <meta property="og:url" content={gallerySeo.url} />
  <meta property="og:image" content={seo.image} />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={seo.imageAlt} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content={seo.image} />
  <meta name="twitter:image:alt" content={seo.imageAlt} />
  <link rel="canonical" href={gallerySeo.url} />
  {@html gallerySeo.discordEmbedScript}
</svelte:head>

<a class="skip-link" href="#contenu">Aller au contenu principal</a>
<Sidebar section="experience" />
<div class="page-shell">
  <main id="contenu" tabindex="-1" {@attach observeScrollReveal}>
    <section class="content-section subpage-section section-shell" aria-labelledby="galerie-title">
      <a class="text-link back-link" href={`${resolve('/')}#experience`}>
        <Icon name="chevron-left" /> Retour aux expériences
      </a>
      <header class="section-heading" data-scroll-reveal>
        <h1 id="galerie-title">Galerie du stage</h1>
        {#if stage}
          <p class="section-meta">
            {stage.organization}{stage.location ? ` | ${stage.location}` : ''} | {stage.period}
          </p>
        {/if}
        <p class="section-description">
          Quelques photos prises pendant mon stage de première année : les outils utilisés et les
          présentations des équipes. Sélectionner un élément pour l’agrandir.
        </p>
      </header>
      <MediaGallery items={stageGallery} />
    </section>
  </main>
  <Footer topHref="#contenu" />
</div>
