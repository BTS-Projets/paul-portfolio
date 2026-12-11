import { error, log } from 'node:console'
import process from 'node:process'
import { setTimeout as delay } from 'node:timers/promises'
import { URL } from 'node:url'

const nciFeed = 'https://www.cancer.gov/publishedcontent/rss/news-events/cancer-currents-blog.rss'
const europePmc = 'https://www.ebi.ac.uk/europepmc/webservices/rest/search'
const collectedOn = new Date().toISOString().slice(0, 10)
const aiTerms =
  'TITLE_ABS:("artificial intelligence" OR "deep learning" OR "machine learning" OR "natural language processing" OR "large language model" OR "large language models" OR LLM)'
const rssAiTerms = /\b(?:artificial intelligence|super intelligence|machine learning|deep learning|AI)\b/i

async function request(url, read) {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await globalThis.fetch(url, { signal: globalThis.AbortSignal.timeout(20000) })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      return await read(response)
    } catch (cause) {
      if (attempt === 1) throw cause
      await delay(750)
    }
  }
}

function decodeXml(text) {
  const trimmed = text.trim()
  const cdata = trimmed.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/)
  if (cdata) return cdata[1].trim()

  return trimmed
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number.parseInt(dec, 10)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
}

function parseRssItems(xml) {
  if (!/<channel\b/i.test(xml)) throw new Error('Canal RSS introuvable')

  const readTag = (block, tag) => {
    const match = block.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'))
    return match ? decodeXml(match[1]) : undefined
  }

  return Array.from(xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi), ([, block]) => ({
    title: readTag(block, 'title'),
    link: readTag(block, 'link'),
    pubDate: readTag(block, 'pubDate'),
    description: readTag(block, 'description') ?? '',
  }))
}

async function fetchNci() {
  const xml = await request(nciFeed, (response) => response.text())

  return parseRssItems(xml)
    .filter(({ title, description }) => rssAiTerms.test(`${title ?? ''} ${description}`))
    .flatMap(({ title, link, pubDate }) => {
      if (!title || !link || !pubDate) return []
      const url = URL.parse(link, nciFeed)
      const date = new Date(pubDate)
      if (url?.origin !== 'https://www.cancer.gov' || !Number.isFinite(date.getTime())) return []
      return [{ title, date: date.toISOString().slice(0, 10), url: url.href }]
    })
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 12)
}

async function searchEuropePmc(topicFilter) {
  const url = new URL(europePmc)
  url.searchParams.set(
    'query',
    `SRC:MED AND ${aiTerms} AND ${topicFilter} AND FIRST_PDATE:[2024-01-01 TO ${collectedOn}] SORT_DATE:y`,
  )
  url.searchParams.set('format', 'json')
  url.searchParams.set('pageSize', '20')

  const { resultList } = await request(url, (response) => response.json())
  if (!Array.isArray(resultList?.result)) throw new Error('Liste de résultats Europe PMC introuvable')

  return resultList.result
    .filter(({ pmid, title }) => /^\d+$/.test(pmid) && title)
    .map(({ pmid, title, firstPublicationDate }) => ({
      title,
      date: /^\d{4}-\d{2}-\d{2}$/.test(firstPublicationDate) ? firstPublicationDate : undefined,
      url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`,
    }))
}

const searches = [
  ['Cancer Currents | Flux RSS du NCI', fetchNci],
  [
    'Europe PMC | Dépistage du cancer',
    () =>
      searchEuropePmc(
        'TITLE_ABS:(mammography OR colonoscopy) AND (PUB_TYPE:"clinical trial" OR PUB_TYPE:"randomized controlled trial") NOT TITLE:protocol',
      ),
  ],
  [
    'Europe PMC | Sécurité vaccinale',
    () =>
      searchEuropePmc(
        'TITLE_ABS:(vaccine* OR vaccination) AND TITLE:(pharmacovigilance OR "vaccine safety" OR "adverse event" OR "adverse events" OR "safety signal") NOT TITLE:("vaccine design" OR "vaccine development")',
      ),
  ],
]

function escapeMarkdown(title) {
  return title.replace(/\s+/g, ' ').replace(/[\\[]()<>*_`&]/g, '\\$&')
}

const results = await Promise.allSettled(searches.map(([, collect]) => collect()))
log('# Collecte de veille — Les Progrès de l’IA dans la Santé')
log(`\nCollecte du ${collectedOn} (UTC)\n`)

for (const [index, [label]] of searches.entries()) {
  const result = results[index]
  log(`## ${label}\n`)
  if (result.status === 'rejected') {
    log('Source indisponible lors de cette collecte.\n')
    error(label, result.reason)
    process.exitCode = 1
    continue
  }
  if (!result.value.length) log('Aucun article correspondant aux filtres.')
  for (const { date, title, url } of result.value) {
    log(`- ${date ? `${date} | ` : ''}[${escapeMarkdown(title)}](<${url}>)`)
  }
  log()
}
