<script lang="ts">
  import Icon from '#lib/components/icon.svelte'
  import { githubUrl, profile } from '#lib/data/profil.js'
</script>

<footer class="site-footer">
  <div class="footer-shell">
    <div>
      <strong>{profile.name}</strong>
      <p>Portfolio BTS | {profile.period}</p>
    </div>
    <div class="footer-links">
      <a href="#accueil">
        <Icon name="arrow-up" /> Retour en haut
      </a>
      <a href={githubUrl} target="_blank" rel="noopener noreferrer">
        <Icon name="github" /> GitHub
      </a>
    </div>
  </div>
</footer>
