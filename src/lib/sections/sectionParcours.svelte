<script lang="ts">
  import SectionHeader from '#lib/components/sectionHeader.svelte'
  import { education } from '#lib/data/formations.js'
  import { profile } from '#lib/data/profil.js'
</script>

<section id="parcours" class="content-section section-shell" aria-labelledby="journey-title" tabindex="-1">
  <SectionHeader id="journey-title" title="Parcours" description={profile.option} />
  <ol class="timeline">
    {#each education as item (item.id)}
      <li class="timeline-item">
        <div class="timeline-period">{item.period}</div>
        <div class="timeline-details" data-scroll-reveal>
          <h3>{item.title}</h3>
          {#if item.institution}<p class="meta-line">{item.institution}</p>{/if}
          {#if item.description}<p>{item.description}</p>{/if}
        </div>
      </li>
    {/each}
  </ol>
</section>
