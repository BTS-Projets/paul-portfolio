<script lang="ts">
  import SectionHeader from '#lib/components/sectionHeader.svelte'
  import { skills } from '#lib/data/competences.js'
  import type { Skill } from '#lib/types/models.js'

  const skillsByCategory: Record<string, Skill[]> = {}
  for (const skill of skills) {
    const categorySkills = skillsByCategory[skill.category] ?? []
    categorySkills.push(skill)
    skillsByCategory[skill.category] = categorySkills
  }
  const groupedSkills = Object.entries(skillsByCategory)
</script>

<section id="competences" class="content-section section-shell" aria-labelledby="skills-title" tabindex="-1">
  <SectionHeader id="skills-title" title="Compétences techniques" />
  <div class="skills-list">
    {#each groupedSkills as [category, categorySkills] (category)}
      <article class="skill-group" data-scroll-reveal>
        <h3>{category}</h3>
        <ul class="skill-list">
          {#each categorySkills as skill, index (skill.name)}
            <li>
              {skill.name}{#if index < categorySkills.length - 1}<span aria-hidden="true">|</span>{/if}
            </li>
          {/each}
        </ul>
      </article>
    {/each}
  </div>
</section>
