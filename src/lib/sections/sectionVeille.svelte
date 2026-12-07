<script lang="ts">
  import Icon from '#lib/components/icon.svelte'
  import SectionHeader from '#lib/components/sectionHeader.svelte'
  import { watchConfig, watchEntries } from '#lib/data/veille.js'

  const dateFormat = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' })
</script>

<section id="veille" class="content-section section-shell" aria-labelledby="watch-title" tabindex="-1">
  <SectionHeader id="watch-title" title="Veille technologique" />

  {#if watchConfig.topic}
    <div class="watch-overview" data-scroll-reveal>
      <article class="watch-topic">
        <h3>{watchConfig.topic}</h3>
        {#if watchConfig.question}
          <p>{watchConfig.question}</p>
        {/if}
        {#if watchConfig.rationale}
          <p>{watchConfig.rationale}</p>
        {/if}
      </article>
      {#if watchConfig.method || watchConfig.keywords.length}
        <dl class="watch-method">
          {#if watchConfig.method}<div>
              <dt>Méthode</dt>
              <dd>{watchConfig.method}</dd>
            </div>{/if}
          {#if watchConfig.keywords.length}<div>
              <dt>Mots-clés</dt>
              <dd>{watchConfig.keywords.join(' | ')}</dd>
            </div>
          {/if}
        </dl>
      {/if}
    </div>
  {:else}
    <p class="empty-inline">Sujet de veille à définir</p>
  {/if}

  {#if watchConfig.tools.length}
    <div class="watch-tools">
      <h3>Outils de collecte</h3>
      <ul class="watch-tool-list">
        {#each watchConfig.tools as tool (tool.name)}
          <li class="watch-tool" data-scroll-reveal>
            <a class="text-link" href={tool.url} target="_blank" rel="external noopener noreferrer">
              {tool.name}
              <Icon name="external" />
            </a>
            <dl class="watch-tool-details">
              <div>
                <dt>Avantage</dt>
                <dd>{tool.advantage}</dd>
              </div>
              <div>
                <dt>Limite</dt>
                <dd>{tool.limitation}</dd>
              </div>
            </dl>
          </li>
        {/each}
      </ul>
    </div>
  {/if}

  {#if watchEntries.length}
    <div class="watch-entries">
      <h3>{watchEntries.length === 1 ? 'Article retenu' : 'Articles retenus'} ({watchEntries.length})</h3>
      <ol class="watch-timeline">
        {#each watchEntries as entry (entry.id)}
          <li>
            <time datetime={entry.date}>{dateFormat.format(new Date(entry.date))}</time>
            <article data-scroll-reveal>
              <h4>{entry.title}</h4>
              <p class="section-meta">{entry.category} | Repéré via {entry.collectedWith}</p>
              <p>{entry.summary}</p>
              {#if entry.impact}
                <p><strong>Apport et limites</strong></p>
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

  {#if watchConfig.synthesis}
    <div class="watch-synthesis" data-scroll-reveal>
      <h3>Synthèse</h3>
      <p>{watchConfig.synthesis}</p>
    </div>
  {/if}
</section>
