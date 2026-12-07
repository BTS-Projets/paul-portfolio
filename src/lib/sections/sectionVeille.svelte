<script lang="ts">
  import Icon from '#lib/components/icon.svelte'
  import SectionHeader from '#lib/components/sectionHeader.svelte'
  import { watchConfig, watchEntries } from '#lib/data/veille.js'
</script>

<section id="veille" class="content-section section-shell" aria-labelledby="watch-title" tabindex="-1">
  <SectionHeader id="watch-title" title="Veille technologique" />

  {#if watchConfig.topic}
    <div class="watch-overview">
      <article class="watch-topic">
        <h3>{watchConfig.topic}</h3>
        {#if watchConfig.rationale}
          <p>{watchConfig.rationale}</p>
        {/if}
      </article>
      {#if watchConfig.method || watchConfig.toolsAndSources.length || watchConfig.keywords.length}
        <dl class="watch-method">
          {#if watchConfig.method}<div>
              <dt>Méthode</dt>
              <dd>{watchConfig.method}</dd>
            </div>{/if}
          {#if watchConfig.toolsAndSources.length}<div>
              <dt>Sources et outils</dt>
              <dd>
                {watchConfig.toolsAndSources.join(', ')}
              </dd>
            </div>
          {/if}
          {#if watchConfig.keywords.length}<div>
              <dt>Mots-clés</dt>
              <dd>{watchConfig.keywords.join(', ')}</dd>
            </div>
          {/if}
        </dl>
      {/if}
    </div>
  {:else}
    <p class="empty-inline">Sujet de veille à définir</p>
  {/if}

  {#if watchEntries.length}
    <div class="watch-entries">
      <ol class="watch-timeline">
        {#each watchEntries as entry (entry.id)}
          <li>
            <time datetime={entry.date}>{entry.date}</time>
            <article>
              <h3>{entry.title}</h3>
              <p class="section-meta">{entry.category}</p>
              <p>{entry.summary}</p>
              {#if entry.impact}
                <h4>Impact</h4>
                <p>{entry.impact}</p>
              {/if}
              <a class="text-link" href={entry.sourceUrl} target="_blank" rel="external noopener noreferrer">
                {entry.sourceName}
                <Icon name="external" />
              </a>
            </article>
          </li>
        {/each}
      </ol>
    </div>
  {/if}
</section>
