<script lang="ts">
  import Icon from '#lib/components/icon.svelte'
  import { githubUrlRepo, profile } from '#lib/data/profil.js'

  let { topHref = '#accueil' }: { topHref?: string } = $props()
</script>

<footer class="site-footer">
  <div class="footer-shell">
    <div>
      <strong>{profile.name}</strong>
      <p>Portfolio BTS | {profile.period}</p>
    </div>
    <div class="footer-links">
      <a href={topHref}>
        <Icon name="arrow-up" /> Retour en haut
      </a>
      <a href={githubUrlRepo} target="_blank" rel="noopener noreferrer">
        <Icon name="github" /> Dépôt GitHub
      </a>
    </div>
  </div>
</footer>
