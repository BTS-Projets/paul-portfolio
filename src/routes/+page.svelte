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
  import { seo } from '#lib/seo.js'
  import type { Attachment } from 'svelte/attachments'
  import { on } from 'svelte/events'
  import { prefersReducedMotion } from 'svelte/motion'

  function finishReveal(event: AnimationEvent): void {
    if (event.animationName === 'scroll-reveal' && event.target instanceof Element) {
      event.target.classList.remove('scroll-revealing')
    }
  }

  const observeScrollReveal: Attachment<HTMLElement> = (content) => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue
          observer.unobserve(target)
          target.classList.remove('scroll-reveal-pending')
          if (prefersReducedMotion.current || target.closest('section')?.matches(':focus-visible')) continue
          if (!target.matches(':focus-within')) target.classList.add('scroll-revealing')
        }
      },
      { rootMargin: '0px 0px -40px' },
    )

    const offEnd = on(content, 'animationend', finishReveal)
    const offCancel = on(content, 'animationcancel', finishReveal)

    for (const block of content.querySelectorAll('[data-scroll-reveal]')) {
      const { top, bottom } = block.getBoundingClientRect()
      if (top >= window.innerHeight || bottom <= 0) {
        block.classList.add('scroll-reveal-pending')
        observer.observe(block)
      }
    }

    return () => {
      observer.disconnect()
      offEnd()
      offCancel()
    }
  }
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
