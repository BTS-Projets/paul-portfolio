<script lang="ts">
  import Footer from '#lib/components/footer.svelte'
  import Sidebar from '#lib/components/sidebar.svelte'
  import SectionAccueil from '#lib/sections/sectionAccueil.svelte'
  import SectionAPropos from '#lib/sections/sectionAPropos.svelte'
  import SectionCompetences from '#lib/sections/sectionCompetences.svelte'
  import SectionContact from '#lib/sections/sectionContact.svelte'
  import SectionExperiences from '#lib/sections/sectionExperiences.svelte'
  import SectionParcours from '#lib/sections/sectionParcours.svelte'
  import SectionTableauSynthese from '#lib/sections/sectionTableauSynthese.svelte'
  import SectionVeille from '#lib/sections/sectionVeille.svelte'
  import { observeScrollReveal } from '#lib/scrollReveal.js'
  import { seo } from '#lib/seo.js'
</script>

<svelte:head>
  <title>{seo.title}</title>
  <meta name="description" content={seo.description} />
  <meta name="theme-color" content={seo.accentColor} />
  <meta property="og:site_name" content="Carnet de développement" />
  <meta property="og:title" content={seo.title} />
  <meta property="og:description" content={seo.description} />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="fr_FR" />
  <meta property="og:url" content={seo.website} />
  <meta property="og:image" content={seo.image} />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={seo.imageAlt} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content={seo.image} />
  <meta name="twitter:image:alt" content={seo.imageAlt} />
  <link rel="canonical" href={seo.website} />
  <link rel="describedby" href={seo.llmsUrl} />
  <link rel="alternate" type="text/markdown" href={seo.markdownUrl} />
  {@html seo.jsonLd}
  {@html seo.discordEmbedScript}
</svelte:head>

<a class="skip-link" href="#contenu">Aller au contenu principal</a>
<Sidebar />
<div class="page-shell">
  <main id="contenu" tabindex="-1" {@attach observeScrollReveal}>
    <SectionAccueil />
    <SectionAPropos />
    <SectionParcours />
    <SectionCompetences />
    <SectionExperiences />
    <SectionVeille />
    <SectionTableauSynthese />
    <SectionContact />
  </main>
  <Footer />
</div>
