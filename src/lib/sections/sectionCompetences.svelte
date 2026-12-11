<script lang="ts">
  import SectionHeader from '#lib/components/sectionHeader.svelte'
  import { skillGroups } from '#lib/data/competences.js'
</script>

<section id="competences" class="content-section section-shell" aria-labelledby="skills-title" tabindex="-1">
  <SectionHeader id="skills-title" title="Compétences techniques" />
  <div class="skills-list">
    {#each skillGroups as group (group.category)}
      <article class="skill-group" data-scroll-reveal>
        <h3>{group.category}</h3>
        <ul class="skill-list">
          {#each group.items as skill (skill)}
            <li>{skill}</li>
          {/each}
        </ul>
      </article>
    {/each}
  </div>
</section>
