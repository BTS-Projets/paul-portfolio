import type { Profile } from '#lib/types/models.js'

export const btsProgram = 'BTS SIO | option SLAM'
export const btsProjectsUrl = 'https://bts.paulmuller.dev/'
export const githubUrl = 'https://github.com/NoltoxGit'
export const githubUrlRepo = 'https://github.com/BTS-Projets/paul-portfolio'

export const profile: Profile = {
  name: 'Paul Muller',
  currentEducation: 'BTS Services Informatiques aux Organisations',
  option: 'Option SLAM | Solutions logicielles et applications métiers',
  period: '2025 → 2027',
  introduction:
    'Je développe des applications web et logicielles dans le cadre de ma formation et de projets personnels.',
  about: [
    'Étudiant français en informatique, je progresse principalement par la réalisation de projets concrets.',
    'Mes activités portent sur le développement web et logiciel, l’automatisation, l’écosystème Minecraft et des contributions open source.',
    'Je participe également à la gestion et au développement du projet HeavenCube.',
  ],
  email: 'pro.paulmuller@gmail.com',
  website: 'https://paulmuller.dev/',
  socialLinks: [
    { label: 'Profil GitHub', url: githubUrl, icon: 'github' },
    { label: 'Dépôt GitHub du portfolio', url: githubUrlRepo, icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/paul-muller-213349326/', icon: 'linkedin' },
    { label: 'Organisation BTS-Projets', url: 'https://github.com/BTS-Projets', icon: 'github' },
  ],
  // TODO: renseigner le projet professionnel après le BTS lorsqu'il sera défini.
}
