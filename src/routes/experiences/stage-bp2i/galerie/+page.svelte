<script lang="ts">
  import { resolve } from '$app/paths'
  import Footer from '#lib/components/footer.svelte'
  import Icon from '#lib/components/icon.svelte'
  import MediaGallery from '#lib/components/mediaGallery.svelte'
  import Sidebar from '#lib/components/sidebar.svelte'
  import { experiences } from '#lib/data/experiences.js'
  import { stageGallery } from '#lib/data/galerieStage.js'
  import { profile } from '#lib/data/profil.js'
  import { observeScrollReveal } from '#lib/scrollReveal.js'
  import { seo } from '#lib/seo.js'

  const stage = experiences.find(({ id }) => id === 'stage-bp2i-2026')
  const title = `Galerie du stage | ${profile.name}`
  const description = `Photos et vidéo du stage de première année de ${profile.name} chez BP2I (groupe BNP Paribas) : poste de travail, outils et présentations de l’équipe Cloud Support.`
  const pageUrl = new URL('experiences/stage-bp2i/galerie', profile.website).href
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta name="theme-color" content={seo.accentColor} />
  <meta property="og:site_name" content="Carnet de développement" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="fr_FR" />
  <meta property="og:url" content={pageUrl} />
  <meta property="og:image" content={seo.image} />
  <meta property="og:image:alt" content={seo.imageAlt} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content={seo.image} />
  <link rel="canonical" href={pageUrl} />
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
          Quelques photos et une vidéo prises pendant mon stage de première année : le poste de travail, les
          outils utilisés et les présentations des équipes. Sélectionner un élément pour l’agrandir.
        </p>
      </header>
      <MediaGallery items={stageGallery} />
    </section>
  </main>
  <Footer topHref="#contenu" />
</div>
