import type { SkillGroup } from '#lib/types/models.js'

export const skillGroups: SkillGroup[] = [
  {
    category: 'Développement',
    items: [
      'Java',
      'JavaScript',
      'TypeScript',
      'Python',
      'PHP',
      'Symfony',
      'Laravel',
      'HTML',
      'CSS',
      'Vue',
      'React',
      'Svelte',
    ],
  },
  {
    category: 'Données',
    items: ['SQL', 'MySQL', 'MariaDB', 'SQLite', 'SQLAlchemy'],
  },
  {
    category: 'Gestion de versions et automatisation',
    items: ['Git et GitHub', 'GitLab', 'GitHub Actions'],
  },
  {
    category: 'Écosystèmes et outils',
    items: [
      'Maven',
      'Gradle',
      'PaperMC',
      'Velocity',
      'Arduino',
      'Cloudflare',
      'IntelliJ IDEA',
      'WebStorm',
      'Visual Studio Code',
    ],
  },
]
