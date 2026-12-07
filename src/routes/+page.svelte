<script lang="ts">
  import Footer from '#lib/components/footer.svelte'
  import Sidebar from '#lib/components/sidebar.svelte'
  import { btsProgram, btsProjectsUrl, profile } from '#lib/data/profil.js'
  import { watchConfig } from '#lib/data/veille.js'
  import SectionAccueil from '#lib/sections/sectionAccueil.svelte'
  import SectionAPropos from '#lib/sections/sectionAPropos.svelte'
  import SectionCompetences from '#lib/sections/sectionCompetences.svelte'
  import SectionContact from '#lib/sections/sectionContact.svelte'
  import SectionExperiences from '#lib/sections/sectionExperiences.svelte'
  import SectionParcours from '#lib/sections/sectionParcours.svelte'
  import SectionTableauSynthese from '#lib/sections/sectionTableauSynthese.svelte'
  import SectionVeille from '#lib/sections/sectionVeille.svelte'
  import { onMount } from 'svelte'

  const title = `${profile.name} - Portfolio | BTS SIO SLAM`
  const description =
    'Portfolio professionnel de Paul Muller, étudiant en BTS SIO option SLAM. Réalisations, compétences, tableau de synthèse E5 et veille sur l’IA dans la santé.'
  const accentColor = '#075bc3'
  const image = new URL('portfolio-social.png', profile.website).href
  const imageAlt = `${profile.name}, ${btsProgram}. Développement web et logiciel. paulmuller.dev`

  const discordEmbed = {
    component: {
      type: 17,
      accent_color: Number.parseInt(accentColor.slice(1), 16),
      components: [
        {
          type: 9,
          components: [
            {
              type: 10,
              content: `# [${profile.name}](${profile.website})\n**${btsProgram}**\n${profile.introduction}`,
            },
          ],
          accessory: {
            type: 11,
            media: { url: new URL('discord-mark.png', profile.website).href },
            description: 'Logo du portfolio de Paul Muller <PM/> | Étudiant en BTS SIO option SLAM',
          },
        },
        { type: 14, spacing: 1 },
        {
          type: 1,
          components: [
            { type: 2, style: 5, label: 'Réalisations', url: btsProjectsUrl },
            { type: 2, style: 5, label: 'Compétences', url: new URL('#competences', profile.website).href },
            {
              type: 2,
              style: 5,
              label: 'Tableau E5',
              url: new URL('#tableau-synthese', profile.website).href,
            },
          ],
        },
        {
          type: 10,
          content: `-# Veille | [${watchConfig.topic ?? 'Veille technologique'}](${new URL('#veille', profile.website)})`,
        },
      ],
    },
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: profile.website,
    name: title,
    description,
    inLanguage: 'fr',
    mainEntity: {
      '@type': 'Person',
      '@id': `${profile.website}#paul-muller`,
      name: profile.name,
      description: profile.introduction,
      url: profile.website,
      sameAs: profile.socialLinks
        .filter(({ label }) => label === 'GitHub' || label === 'LinkedIn')
        .map(({ url }) => url),
    },
  }
  function serializeScriptData(data: object): string {
    return JSON.stringify(data).replaceAll('<', '\\u003c')
  }

  const jsonLd = `<script type="application/ld+json">${serializeScriptData(structuredData)}</${'script'}>`
  const discordEmbedScript = `<script id="discord:component-embed" type="application/json">${serializeScriptData(discordEmbed)}</${'script'}>`

  let main: HTMLElement

  onMount(() => {
    const content = main
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue
          observer.unobserve(target)
          target.classList.remove('scroll-reveal-pending')
          if (!motion.matches || target.closest('section')?.matches(':focus-visible')) continue
          if (!target.matches(':focus-within')) target.classList.add('scroll-revealing')
        }
      },
      { rootMargin: '0px 0px -40px' },
    )

    function finishReveal(event: AnimationEvent): void {
      if (event.animationName === 'scroll-reveal' && event.target instanceof Element) {
        event.target.classList.remove('scroll-revealing')
      }
    }

    content.addEventListener('animationend', finishReveal)
    content.addEventListener('animationcancel', finishReveal)

    for (const block of content.querySelectorAll('[data-scroll-reveal]')) {
      const { top, bottom } = block.getBoundingClientRect()
      if (top >= window.innerHeight || bottom <= 0) {
        block.classList.add('scroll-reveal-pending')
        observer.observe(block)
      }
    }

    return () => {
      observer.disconnect()
      content.removeEventListener('animationend', finishReveal)
      content.removeEventListener('animationcancel', finishReveal)
    }
  })
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta name="theme-color" content={accentColor} />
  <meta property="og:site_name" content="Carnet de développement" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="fr_FR" />
  <meta property="og:url" content={profile.website} />
  <meta property="og:image" content={image} />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={imageAlt} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content={image} />
  <meta name="twitter:image:alt" content={imageAlt} />
  <link rel="canonical" href={profile.website} />
  <link rel="describedby" href={new URL('llms.txt', profile.website).href} />
  <link rel="alternate" type="text/markdown" href={new URL('index.md', profile.website).href} />
  <!-- eslint-disable svelte/no-at-html-tags -- Both data scripts have fixed wrappers and escape all less-than characters in the JSON. -->
  {@html jsonLd}
  {@html discordEmbedScript}
  <!-- eslint-enable svelte/no-at-html-tags -->
</svelte:head>

<a class="skip-link" href="#contenu">Aller au contenu principal</a>
<Sidebar />
<div class="page-shell">
  <main id="contenu" tabindex="-1" bind:this={main}>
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
