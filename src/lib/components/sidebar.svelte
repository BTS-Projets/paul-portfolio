<script lang="ts">
  import { asset, resolve } from '$app/paths'
  import Icon from '#lib/components/icon.svelte'
  import { btsProjectsUrl, profile } from '#lib/data/profil.js'
  import { onMount } from 'svelte'
  import { MediaQuery } from 'svelte/reactivity'

  const navigation = [
    { id: 'accueil', label: 'Accueil', href: '#accueil', icon: 'home' },
    { id: 'a-propos', label: 'À propos', href: '#a-propos', icon: 'person' },
    { id: 'parcours', label: 'Parcours', href: '#parcours', icon: 'education' },
    { id: 'competences', label: 'Compétences', href: '#competences', icon: 'code' },
    { id: 'experience', label: 'Expériences', href: '#experience', icon: 'briefcase' },
    { id: 'veille', label: 'Veille technologique', href: '#veille', icon: 'watch' },
    {
      id: 'tableau-synthese',
      label: 'Tableau de synthèse',
      href: '#tableau-synthese',
      icon: 'pdf',
    },
    { id: 'contact', label: 'Contact', href: '#contact', icon: 'mail' },
  ] as const

  type SectionId = (typeof navigation)[number]['id']

  // On a secondary page, links lead back to the home page sections and the given section stays active.
  let { section }: { section?: SectionId } = $props()

  const homeHref = resolve('/')
  let activeSection = $state('accueil')
  let footerVisible = $state(false)
  let currentSection = $derived(section ?? (footerVisible ? 'contact' : activeSection))

  function sectionHref(hash: string): string {
    return section ? `${homeHref}${hash}` : hash
  }

  let menuOpen = $state(false)
  let drawer: HTMLDialogElement
  let menuButton: HTMLButtonElement
  const isDesktop = new MediaQuery('(min-width: 1025px)')

  function setActiveSection(sectionId: string): void {
    activeSection = sectionId
  }

  function openMenu(): void {
    menuButton.focus()
    drawer.showModal()
    menuOpen = true
    drawer.querySelector<HTMLAnchorElement>('nav a')?.focus()
  }

  function closeMenu(): void {
    if (drawer?.open) drawer.close()
  }

  function handleDrawerClose(): void {
    menuOpen = drawer.open
  }

  function followMobileLink(sectionId: string): void {
    setActiveSection(sectionId)
    closeMenu()
  }

  $effect(() => {
    if (isDesktop.current) closeMenu()
  })

  onMount(() => {
    if (section) return

    const hash = window.location.hash.slice(1)
    if (navigation.some((item) => item.id === hash)) activeSection = hash

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) activeSection = entry.target.id
        }
      },
      { rootMargin: '-18% 0px -70% 0px' },
    )

    for (const item of navigation) {
      const section = document.getElementById(item.id)
      if (section) observer.observe(section)
    }

    // At the bottom of the page, Contact can remain below the reading line.
    const footerThreshold = 0.98
    const footerObserver = new IntersectionObserver(
      (entries) => {
        footerVisible = (entries.at(-1)?.intersectionRatio ?? 0) >= footerThreshold
      },
      { threshold: footerThreshold },
    )
    const footer = document.querySelector('.site-footer')
    if (footer) footerObserver.observe(footer)

    return () => {
      observer.disconnect()
      footerObserver.disconnect()
    }
  })
</script>

{#snippet identity()}
  <a class="site-identity" href={sectionHref('#accueil')} aria-label="Accueil du portfolio de Paul Muller">
    <img class="identity-mark" src={asset('favicon.svg')} alt="" width="40" height="40" />
    <strong>{profile.name}</strong>
  </a>
{/snippet}

{#snippet navigationLinks(mobile = false)}
  <nav class="side-navigation" aria-label="Navigation principale">
    {#each navigation as item (item.id)}
      <a
        href={sectionHref(item.href)}
        aria-current={currentSection === item.id ? 'location' : undefined}
        onclick={() => (mobile ? followMobileLink(item.id) : setActiveSection(item.id))}
      >
        <Icon name={item.icon} />
        {item.label}
      </a>
    {/each}
  </nav>
{/snippet}

<aside class="site-sidebar" aria-label="Navigation du portfolio">
  <div class="sidebar-identity">{@render identity()}</div>
  {@render navigationLinks()}
  <div class="sidebar-projects">
    <a href={btsProjectsUrl} target="_blank" rel="external noopener noreferrer">
      Réalisations BTS <Icon name="external" />
    </a>
  </div>
</aside>

<header class="mobile-header">
  {@render identity()}
  <button
    bind:this={menuButton}
    class="menu-button"
    type="button"
    aria-haspopup="dialog"
    aria-controls="mobile-navigation"
    aria-expanded={menuOpen}
    onclick={openMenu}
  >
    <span class="visually-hidden">Ouvrir la navigation</span>
    <Icon name="menu" />
  </button>
</header>

<dialog
  id="mobile-navigation"
  bind:this={drawer}
  class="mobile-drawer"
  closedby="any"
  aria-labelledby="mobile-menu-title"
  onclose={handleDrawerClose}
>
  <header class="drawer-header">
    <h2 id="mobile-menu-title">Portfolio</h2>
    <button class="close-button" type="button" aria-label="Fermer la navigation" onclick={closeMenu}>
      <Icon name="close" />
    </button>
  </header>
  {@render navigationLinks(true)}
  <a class="drawer-project-link" href={btsProjectsUrl} target="_blank" rel="external noopener noreferrer">
    Réalisations BTS <Icon name="external" />
  </a>
</dialog>
