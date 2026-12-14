import { experiences } from '#lib/data/experiences.js'
import { btsProjectsUrl, profile } from '#lib/data/profil.js'

export const prerender = true

export function GET() {
  const markdown = [
    `# ${profile.name} — Portfolio professionnel`,
    `${profile.currentEducation} | ${profile.option} | ${profile.period}`,
    profile.introduction,
    '## À propos',
    ...profile.about,
    '## Expériences',
    ...experiences.flatMap((experience) => [
      `### ${experience.title} — ${experience.organization}`,
      experience.period,
      experience.summary,
      experience.focusAreas.map((area) => `- ${area}`).join('\n'),
      ...(experience.galleryPath
        ? [`[Galerie du stage](${new URL(experience.galleryPath, profile.website)})`]
        : []),
    ]),
    '## Liens publics',
    [
      `- [Portfolio officiel](${profile.website})`,
      `- [Réalisations BTS](${btsProjectsUrl})`,
      `- [Tableau de synthèse E5](${new URL('documents/tableau-synthese-e5.pdf', profile.website)})`,
      ...profile.socialLinks.map(({ label, url }) => `- [${label}](${url})`),
    ].join('\n'),
  ].join('\n\n')

  return new Response(`${markdown}\n`, { headers: { 'content-type': 'text/markdown; charset=utf-8' } })
}
