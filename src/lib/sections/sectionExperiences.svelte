<script lang="ts">
  import { resolve } from '$app/paths'
  import type { Path } from '$app/types'
  import SectionHeader from '#lib/components/sectionHeader.svelte'
  import { experiences } from '#lib/data/experiences.js'
</script>

<section
  id="experience"
  class="content-section section-shell"
  aria-labelledby="experience-title"
  tabindex="-1"
>
  <SectionHeader id="experience-title" title="Expériences" />
  <div class="experience-list">
    {#each experiences as experience (experience.id)}
      <article class="experience-card" data-scroll-reveal>
        <header class="experience-header">
          <h3>{experience.title}</h3>
          <p class="experience-organization">
            {experience.organization}{experience.location ? ` | ${experience.location}` : ''}
          </p>
          <p class="section-meta">
            {experience.period}{experience.duration ? ` | ${experience.duration}` : ''}
          </p>
        </header>
        {#if experience.context}<p class="experience-context">{experience.context}</p>{/if}
        <p class="experience-summary">{experience.summary}</p>
        <div class="experience-details">
          <div>
            <h4>Domaines abordés</h4>
            <ul class="focus-list">
              {#each experience.focusAreas as focus (focus)}
                <li>{focus}</li>
              {/each}
            </ul>
          </div>
          <div>
            <h4>Technologies et outils</h4>
            <ul class="skill-list">
              {#each experience.technologies as technology (technology)}
                <li>{technology}</li>
              {/each}
            </ul>
          </div>
        </div>
        {#if experience.galleryPath}
          <p class="experience-gallery">
            Les photos et la vidéo prises pendant ce stage sont réunies dans la
            <a href={resolve<Path>(experience.galleryPath)}>galerie du stage</a>.
          </p>
        {/if}
        {#if experience.detailPath}
          <footer class="experience-footer">
            <a class="text-link" href={resolve<Path>(experience.detailPath)}>Voir l’expérience</a>
          </footer>
        {/if}
      </article>
    {/each}
  </div>
</section>
