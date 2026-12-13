<script lang="ts">
  import Icon from '#lib/components/icon.svelte'
  import SectionHeader from '#lib/components/sectionHeader.svelte'
  import { profile } from '#lib/data/profil.js'
</script>

<section id="contact" class="content-section section-shell" aria-labelledby="contact-title" tabindex="-1">
  <SectionHeader id="contact-title" title="Contact" />
  <div class="contact-links" data-scroll-reveal>
    {#if profile.email}
      <a class="button button-primary" href={`mailto:${profile.email}`} rel="external">
        <Icon name="mail" />
        {profile.email}
      </a>
    {/if}
    {#each profile.socialLinks as link (link.url)}
      <a class="button button-secondary" href={link.url} target="_blank" rel="external noopener noreferrer">
        {#if link.icon}
          <Icon name={link.icon} />
        {/if}
        {link.label}
        <Icon name="external" />
      </a>
    {/each}
  </div>
  {#if profile.professionalGoal}
    <h3 class="contact-goal">Après le BTS</h3>
    <p>{profile.professionalGoal}</p>
  {/if}
</section>
