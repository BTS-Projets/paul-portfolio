import type { WatchConfig, WatchEntry } from '../types/models'

export const watchConfig: WatchConfig = {
  topic: 'Les Progrès de l’IA dans la Santé',
  question:
    'Dans quels cas l’IA aide-t-elle à mieux dépister les cancers ou à surveiller la sécurité des vaccins ?',
  method:
    'Un script relève les nouvelles publications du flux RSS du National Cancer Institute et interroge Europe PMC par mots-clés. Je vérifie ensuite les articles retenus, leur méthode et la portée de leurs résultats.',
  tools: [
    {
      name: 'Flux RSS Cancer Currents',
      url: 'https://www.cancer.gov/syndication/rss',
      advantage:
        'Récupère les publications du National Cancer Institute et donne du contexte sur la recherche.',
      limitation:
        'Couvre surtout le cancer. Les actualités et les entretiens ne fournissent pas toujours de résultats cliniques.',
    },
    {
      name: 'API Europe PMC',
      url: 'https://dev.europepmc.org/RestfulWebService',
      advantage:
        'Filtre les publications biomédicales par mots-clés, type d’étude et date. Les notices renvoient à PubMed.',
      limitation:
        'Les mots-clés peuvent écarter des études pertinentes. Il faut relire les résumés et examiner la qualité des études retenues.',
    },
  ],
  keywords: ['Intelligence artificielle', 'Mammographie', 'Dépistage du cancer', 'Sécurité vaccinale'],
  synthesis:
    'Les études retenues montrent deux usages distincts. En mammographie, l’IA aide à repérer des cancers lors du dépistage. Pour les vaccins, elle facilite le traitement de textes déjà publiés. Le bénéfice clinique doit être évalué pour chaque usage.',
}

export const watchEntries: WatchEntry[] = [
  {
    id: 'nci-ia-cancers-pediatriques',
    date: '2026-09-14',
    title: 'L’IA dans la recherche sur les cancers pédiatriques',
    sourceName: 'National Cancer Institute | Cancer Currents',
    sourceUrl:
      'https://www.cancer.gov/news-events/cancer-currents-blog/2026/childhood-cancer-research-widemann',
    category: 'Recherche en cancérologie',
    collectedWith: 'flux RSS',
    summary:
      'Le National Cancer Institute présente des pistes pour analyser des lames de tissus numérisées, mieux caractériser certaines tumeurs et aider à repérer les essais cliniques adaptés.',
    impact:
      'Le partage de données est particulièrement utile pour étudier des cancers rares. L’entretien présente des usages possibles, dont le bénéfice clinique reste à mesurer.',
    tags: ['Cancers pédiatriques', 'Anatomopathologie'],
  },
  {
    id: 'masai-depistage-sein',
    date: '2026-01-31',
    title: 'MASAI | La mammographie assistée par IA',
    sourceName: 'The Lancet | PubMed',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/41620232/',
    category: 'Dépistage du cancer du sein',
    collectedWith: 'Europe PMC',
    summary:
      'Dans cet essai randomisé suédois, la lecture assistée par IA a atteint une sensibilité de 80,5 %, contre 73,8 % avec la double lecture habituelle. La spécificité était de 98,5 % dans les deux groupes.',
    impact:
      'L’IA a aidé les radiologues à repérer davantage de cancers parmi les cas présents, avec une capacité comparable à identifier les examens sans cancer. L’étude évalue la performance du dépistage. Elle ne mesure pas un gain de survie.',
    tags: ['Mammographie', 'Essai randomisé'],
  },
  {
    id: 'llm-notices-vaccins',
    date: '2025-05-23',
    title: 'L’IA pour analyser les notices de vaccins',
    sourceName: 'Journal of Biomedical Semantics | Article original',
    sourceUrl: 'https://link.springer.com/article/10.1186/s13326-025-00331-8',
    category: 'Sécurité vaccinale',
    collectedWith: 'Europe PMC',
    summary:
      'Les chercheurs ont utilisé un modèle de langage pour extraire les informations sur les événements indésirables figurant dans les notices de 111 vaccins autorisés.',
    impact:
      'L’extraction automatique facilite le tri et la comparaison de notices. L’étude porte sur les textes publiés et ne permet pas de mesurer la fréquence réelle des événements chez les personnes vaccinées.',
    tags: ['Vaccins', 'Traitement automatique du langage'],
  },
]
