import process from 'node:process'
import { setTimeout as delay } from 'node:timers/promises'

interface WatchItem {
  title: string
  date?: string
  url: string
}

interface RssItem {
  title?: string
  link?: string
  pubDate?: string
  description: string
}

interface EuropePmcResult {
  pmid?: string
  title?: string
  firstPublicationDate?: string
}

interface EuropePmcResponse {
  resultList?: {
    result?: EuropePmcResult[]
  }
}

type SearchEntry = readonly [label: string, collect: () => Promise<WatchItem[]>]

const nciFeed = 'https://www.cancer.gov/publishedcontent/rss/news-events/cancer-currents-blog.rss'
const europePmc = 'https://www.ebi.ac.uk/europepmc/webservices/rest/search'
const collectedOn = Temporal.Now.plainDateISO('UTC').toString()
const aiTerms =
  'TITLE_ABS:("artificial intelligence" OR "deep learning" OR "machine learning" OR "natural language processing" OR "large language model" OR "large language models" OR LLM)'
const rssAiTerms = /\b(?:artificial intelligence|super intelligence|machine learning|deep learning|AI)\b/i

async function request<T>(url: string | URL, read: (response: Response) => Promise<T>): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(20_000) })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      return await read(response)
    } catch (cause) {
      if (attempt === 1) throw cause
      await delay(750)
    }
  }
}

function decodeXml(text: string): string {
  const trimmed = text.trim()
  const cdata = trimmed.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/)
  if (cdata?.[1] !== undefined) return cdata[1].trim()

  return trimmed
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number.parseInt(dec, 10)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
}

function parseRssItems(xml: string): IteratorObject<RssItem, undefined, unknown> {
  if (!/<channel\b/i.test(xml)) throw new Error('Canal RSS introuvable')

  const readTag = (block: string, tag: string): string | undefined => {
    const content = block.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'))?.[1]
    return content !== undefined ? decodeXml(content) : undefined
  }

  return xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi).map(([, block]) => {
    const content = block ?? ''
    return {
      title: readTag(content, 'title'),
      link: readTag(content, 'link'),
      pubDate: readTag(content, 'pubDate'),
      description: readTag(content, 'description') ?? '',
    }
  })
}

async function fetchNci(): Promise<WatchItem[]> {
  const xml = await request(nciFeed, (response) => response.text())

  return parseRssItems(xml)
    .filter(({ title, description }) => rssAiTerms.test(`${title ?? ''} ${description}`))
    .flatMap(({ title, link, pubDate }): WatchItem[] => {
      if (!title || !link || !pubDate) return []
      const url = URL.parse(link, nciFeed)
      const timestamp = Date.parse(pubDate)
      if (url?.origin !== 'https://www.cancer.gov' || !Number.isFinite(timestamp)) return []
      const date = Temporal.Instant.fromEpochMilliseconds(timestamp)
        .toZonedDateTimeISO('UTC')
        .toPlainDate()
        .toString()
      return [{ title, date, url: url.href }]
    })
    .toArray()
    .toSorted((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
    .slice(0, 12)
}

async function searchEuropePmc(topicFilter: string): Promise<WatchItem[]> {
  const url = new URL(europePmc)
  url.searchParams.set(
    'query',
    `SRC:MED AND ${aiTerms} AND ${topicFilter} AND FIRST_PDATE:[2024-01-01 TO ${collectedOn}] SORT_DATE:y`,
  )
  url.searchParams.set('format', 'json')
  url.searchParams.set('pageSize', '20')

  const { resultList } = await request<EuropePmcResponse>(url, (response) => response.json())
  if (!Array.isArray(resultList?.result)) throw new Error('Liste de résultats Europe PMC introuvable')

  return resultList.result
    .filter(
      (item): item is { pmid: string; title: string; firstPublicationDate?: string } =>
        typeof item.pmid === 'string' &&
        /^\d+$/.test(item.pmid) &&
        typeof item.title === 'string' &&
        item.title.length > 0,
    )
    .map(({ pmid, title, firstPublicationDate }) => ({
      title,
      date:
        typeof firstPublicationDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(firstPublicationDate)
          ? firstPublicationDate
          : undefined,
      url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`,
    }))
}

const searches: readonly SearchEntry[] = [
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

function escapeMarkdown(title: string): string {
  return title.replace(/\s+/g, ' ').replace(/[\\[]()<>*_`&]/g, '\\$&')
}

const results = await Promise.allSettled(searches.map(([, collect]) => collect()))
console.log('# Collecte de veille — Les Progrès de l’IA dans la Santé')
console.log(`\nCollecte du ${collectedOn} (UTC)\n`)

for (const [index, [label]] of searches.entries()) {
  const result = results[index]
  if (!result) continue
  console.log(`## ${label}\n`)
  if (result.status === 'rejected') {
    console.log('Source indisponible lors de cette collecte.\n')
    console.error(label, result.reason)
    process.exitCode = 1
    continue
  }
  if (!result.value.length) console.log('Aucun article correspondant aux filtres.')
  for (const { date, title, url } of result.value) {
    console.log(`- ${date ? `${date} | ` : ''}[${escapeMarkdown(title)}](<${url}>)`)
  }
  console.log()
}
