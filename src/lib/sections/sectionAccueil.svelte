<script lang="ts">
  import { asset } from '$app/paths'
  import Icon from '#lib/components/icon.svelte'
  import { btsProgram, btsProjectsUrl, profile } from '#lib/data/profil.js'
</script>

<section id="accueil" class="hero section-shell" aria-labelledby="hero-title" tabindex="-1">
  <div class="hero-content">
    <p class="hero-period">Portfolio BTS | {profile.period}</p>
    <h1 id="hero-title">{profile.name}</h1>
    <p class="hero-role">{btsProgram}</p>
    <p class="hero-lead">{profile.introduction}</p>
    <div class="action-row">
      <a
        class="button button-primary"
        href={btsProjectsUrl}
        target="_blank"
        rel="external noopener noreferrer"
      >
        Réalisations BTS <Icon name="external" />
      </a>
      <a class="button button-secondary" href="#tableau-synthese">
        <Icon name="pdf" /> Tableau de synthèse
      </a>
    </div>
  </div>

  <div class="hero-mark" aria-hidden="true">
    <img src={asset('favicon.svg')} alt="" width="144" height="144" />
  </div>
</section>
