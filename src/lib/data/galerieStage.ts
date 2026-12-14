import type { GalleryMedia } from '#lib/types/models.js'

// Originaux dans static/images/stage-bp2i/, aperçus WebP dans static/images/stage-bp2i/apercus/.
export const stageGallery: GalleryMedia[] = [
  {
    id: 'prompt-assistant-ia',
    kind: 'photo',
    title: 'Prompt d’un assistant IA de support',
    description:
      'Code Python définissant le prompt d’un assistant IA chargé de proposer une procédure de résolution d’incident à partir de tickets similaires.',
    src: 'images/stage-bp2i/stage-01.jpg',
    preview: 'images/stage-bp2i/apercus/stage-01-800.webp',
    large: 'images/stage-bp2i/apercus/stage-01-large.webp',
    largeWidth: 2400,
    width: 4080,
    height: 1840,
  },
  {
    id: 'processus-suivi',
    kind: 'photo',
    title: 'Processus de suivi des incidents',
    description:
      'Schéma du processus de suivi des sujets entre le support N2, le Problem Management et Cloud Operations.',
    src: 'images/stage-bp2i/stage-02.jpg',
    preview: 'images/stage-bp2i/apercus/stage-02-800.webp',
    large: 'images/stage-bp2i/apercus/stage-02-large.webp',
    largeWidth: 2400,
    width: 4080,
    height: 1840,
  },
  {
    id: 'missions-cloud-support',
    kind: 'photo',
    title: 'Missions de l’équipe Cloud Support',
    description:
      'Diapositive présentant les missions de Cloud Operations : suivi du backlog, analyse et dispatch des tickets, gestion des requêtes.',
    src: 'images/stage-bp2i/stage-03.jpg',
    preview: 'images/stage-bp2i/apercus/stage-03-800.webp',
    large: 'images/stage-bp2i/apercus/stage-03-large.webp',
    largeWidth: 2400,
    width: 4080,
    height: 1840,
  },
  {
    id: 'dashboard-cloud-support',
    kind: 'photo',
    title: 'Tableau de bord Cloud Support',
    description:
      'Tableau de bord de suivi des incidents Cloud Support, avec des indicateurs chiffrés et la répartition des tickets.',
    src: 'images/stage-bp2i/stage-04.jpg',
    preview: 'images/stage-bp2i/apercus/stage-04-800.webp',
    large: 'images/stage-bp2i/apercus/stage-04-large.webp',
    largeWidth: 2400,
    width: 4080,
    height: 1840,
  },
  {
    id: 'definition-sla',
    kind: 'photo',
    title: 'Définition des SLA',
    description:
      'Tableau des délais de résolution cibles (SLA) selon la priorité de l’incident, de critique à très basse.',
    src: 'images/stage-bp2i/stage-05.jpg',
    preview: 'images/stage-bp2i/apercus/stage-05-800.webp',
    large: 'images/stage-bp2i/apercus/stage-05-large.webp',
    largeWidth: 2400,
    width: 4080,
    height: 1840,
  },
  {
    id: 'planning-semaine',
    kind: 'photo',
    title: 'Planning d’une semaine de présentations',
    description:
      'Planning de la semaine du 27 au 31 juillet : présentations du Cloud Support, du SRE, du Problem Management et de l’automatisation.',
    src: 'images/stage-bp2i/stage-06.jpg',
    preview: 'images/stage-bp2i/apercus/stage-06-800.webp',
    large: 'images/stage-bp2i/apercus/stage-06-large.webp',
    largeWidth: 2400,
    width: 4080,
    height: 1840,
  },
]
