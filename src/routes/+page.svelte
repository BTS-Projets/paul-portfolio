<script lang="ts">
  import Footer from '#lib/components/footer.svelte'
  import Sidebar from '#lib/components/sidebar.svelte'
  import { profile } from '#lib/data/profil.js'
  import SectionAccueil from '#lib/sections/sectionAccueil.svelte'
  import SectionAPropos from '#lib/sections/sectionAPropos.svelte'
  import SectionCompetences from '#lib/sections/sectionCompetences.svelte'
  import SectionContact from '#lib/sections/sectionContact.svelte'
  import SectionExperiences from '#lib/sections/sectionExperiences.svelte'
  import SectionParcours from '#lib/sections/sectionParcours.svelte'
  import SectionTableauSynthese from '#lib/sections/sectionTableauSynthese.svelte'
  import SectionVeille from '#lib/sections/sectionVeille.svelte'

  const title = `${profile.name} - Portfolio | BTS SIO SLAM`
  const description =
    'Portfolio professionnel de Paul Muller, étudiant en BTS SIO option SLAM : développement web et logiciel, parcours, expérience et tableau de synthèse E5.'
  const image = new URL('portfolio-social.png', profile.website).href
  const imageAlt = 'Paul Muller, BTS SIO | option SLAM. Développement web et logiciel. paulmuller.dev'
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
  const jsonLd = `<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</${'script'}>`
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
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
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON-LD uses a fixed script wrapper and escapes all less-than characters in the JSON. -->
  {@html jsonLd}
</svelte:head>

<a class="skip-link" href="#contenu">Aller au contenu principal</a>
<Sidebar />
<div class="page-shell">
  <main id="contenu" tabindex="-1">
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
