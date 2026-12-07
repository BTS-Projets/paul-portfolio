<script lang="ts">
  import { asset } from '$app/paths'
  import Icon from '#lib/components/icon.svelte'
  import { profile } from '#lib/data/profil.js'
  import { onMount } from 'svelte'

  const navigation = [
    { id: 'accueil', label: 'Accueil', href: '#accueil' },
    { id: 'a-propos', label: 'À propos', href: '#a-propos' },
    { id: 'parcours', label: 'Parcours', href: '#parcours' },
    { id: 'competences', label: 'Compétences', href: '#competences' },
    { id: 'experience', label: 'Expériences', href: '#experience' },
    { id: 'veille', label: 'Veille technologique', href: '#veille' },
    {
      id: 'tableau-synthese',
      label: 'Tableau de synthèse',
      href: '#tableau-synthese',
    },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ] as const

  let activeSection = $state('accueil')
  let footerVisible = $state(false)
  let menuOpen = $state(false)
  let drawer: HTMLDialogElement
  let menuButton: HTMLButtonElement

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
    if (drawer.open) drawer.close()
  }

  function handleDrawerClose(): void {
    menuOpen = drawer.open
  }

  function followMobileLink(sectionId: string): void {
    setActiveSection(sectionId)
    closeMenu()
  }

  onMount(() => {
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

    const desktopQuery = window.matchMedia('(min-width: 1025px)')
    const handleDesktopChange = (): void => {
      if (desktopQuery.matches) closeMenu()
    }
    desktopQuery.addEventListener('change', handleDesktopChange)

    return () => {
      observer.disconnect()
      footerObserver.disconnect()
      desktopQuery.removeEventListener('change', handleDesktopChange)
    }
  })
</script>

{#snippet identity()}
  <!-- eslint-disable svelte/no-navigation-without-resolve -- This is an in-page hash, not a routed pathname. -->
  <a class="site-identity" href="#accueil" aria-label="Accueil du portfolio de Paul Muller">
    <img class="identity-mark" src={asset('favicon.svg')} alt="" width="40" height="40" />
    <strong>{profile.name}</strong>
  </a>
  <!-- eslint-enable svelte/no-navigation-without-resolve -->
{/snippet}

{#snippet navigationLinks(mobile = false)}
  <nav class="side-navigation" aria-label="Navigation principale">
    <!-- eslint-disable svelte/no-navigation-without-resolve -- All navigation links target in-page section hashes. -->
    {#each navigation as item (item.id)}
      <a
        href={item.href}
        aria-current={(footerVisible ? 'contact' : activeSection) === item.id ? 'location' : undefined}
        onclick={() => (mobile ? followMobileLink(item.id) : setActiveSection(item.id))}
      >
        {item.label}
      </a>
    {/each}
    <!-- eslint-enable svelte/no-navigation-without-resolve -->
  </nav>
{/snippet}

<aside class="site-sidebar" aria-label="Navigation du portfolio">
  <div class="sidebar-identity">{@render identity()}</div>
  {@render navigationLinks()}
  <div class="sidebar-projects">
    <a href="https://bts.paulmuller.dev/" target="_blank" rel="external noopener noreferrer">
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
  <a
    class="drawer-project-link"
    href="https://bts.paulmuller.dev/"
    target="_blank"
    rel="external noopener noreferrer"
  >
    Réalisations BTS <Icon name="external" />
  </a>
</dialog>
