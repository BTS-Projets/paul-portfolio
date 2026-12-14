import { btsProgram, btsProjectsUrl, profile } from '#lib/data/profil.js'
import { watchConfig } from '#lib/data/veille.js'

const title = `${profile.name} - Portfolio | BTS SIO SLAM`
const description =
  'Portfolio professionnel de Paul Muller, étudiant en BTS SIO option SLAM. Réalisations, compétences, tableau de synthèse E5 et veille sur l’IA dans la santé.'
const accentColor = '#075bc3'
const image = new URL('portfolio-social.png', profile.website).href
const imageAlt = `${profile.name}, ${btsProgram}. Développement web et logiciel. paulmuller.dev`

const discordEmbed = {
  component: {
    type: 17,
    accent_color: Number.parseInt(accentColor.slice(1), 16),
    components: [
      {
        type: 9,
        components: [
          {
            type: 10,
            content: `# [${profile.name}](${profile.website})\n**${btsProgram}**\n${profile.introduction}`,
          },
        ],
        accessory: {
          type: 11,
          media: { url: new URL('discord-mark.png', profile.website).href },
          description: 'Logo du portfolio de Paul Muller <PM/> | Étudiant en BTS SIO option SLAM',
        },
      },
      { type: 14, spacing: 1 },
      {
        type: 1,
        components: [
          { type: 2, style: 5, label: 'Réalisations', url: btsProjectsUrl },
          { type: 2, style: 5, label: 'Compétences', url: new URL('#competences', profile.website).href },
          {
            type: 2,
            style: 5,
            label: 'Tableau E5',
            url: new URL('#tableau-synthese', profile.website).href,
          },
        ],
      },
      {
        type: 10,
        content: `-# Veille | [${watchConfig.topic ?? 'Veille technologique'}](${new URL('#veille', profile.website)})`,
      },
    ],
  },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: profile.website,
  name: title,
  description,
  inLanguage: 'fr',
  mainEntity: {
    '@type': 'Person',
    '@id': `${profile.website}#paul-muller`,
    name: profile.name,
    description: profile.introduction,
    url: profile.website,
    sameAs: profile.socialLinks
      .filter(({ label }) => label === 'GitHub' || label === 'LinkedIn')
      .map(({ url }) => url),
  },
}

function serializeScriptData(data: object): string {
  return JSON.stringify(data).replaceAll('<', '\\u003c')
}

function createDiscordEmbedScript(embed: object): string {
  return `<script id="discord:component-embed" type="application/json">${serializeScriptData(embed)}</${'script'}>`
}

const galleryTitle = `Galerie du stage | ${profile.name}`
const galleryDescription =
  'Photos du stage de première année de Paul Muller chez BP2I (groupe BNP Paribas) : outils utilisés et présentations de l’équipe Cloud Support.'
const galleryUrl = new URL('experiences/stage-bp2i/galerie', profile.website).href

const galleryDiscordEmbed = {
  component: {
    type: 17,
    accent_color: Number.parseInt(accentColor.slice(1), 16),
    components: [
      {
        type: 9,
        components: [
          {
            type: 10,
            content: `# [Galerie du stage](${galleryUrl})\n**Stage de première année | BP2I, Montreuil**\nPhotos prises pendant le stage : outils utilisés et présentations de l’équipe.`,
          },
        ],
        accessory: {
          type: 11,
          media: { url: new URL('discord-mark.png', profile.website).href },
          description: 'Logo du portfolio de Paul Muller <PM/> | Étudiant en BTS SIO option SLAM',
        },
      },
      { type: 14, spacing: 1 },
      {
        type: 1,
        components: [
          { type: 2, style: 5, label: 'Portfolio', url: profile.website },
          { type: 2, style: 5, label: 'Expériences', url: new URL('#experience', profile.website).href },
          { type: 2, style: 5, label: 'Réalisations', url: btsProjectsUrl },
        ],
      },
      {
        type: 10,
        content: `-# Expérience | [Stage de première année chez BP2I](${new URL('#experience', profile.website)})`,
      },
    ],
  },
}

export const seo = {
  title,
  description,
  accentColor,
  website: profile.website,
  image,
  imageAlt,
  llmsUrl: new URL('llms.txt', profile.website).href,
  markdownUrl: new URL('index.md', profile.website).href,
  jsonLd: `<script type="application/ld+json">${serializeScriptData(structuredData)}</${'script'}>`,
  discordEmbedScript: createDiscordEmbedScript(discordEmbed),
}

export const gallerySeo = {
  title: galleryTitle,
  description: galleryDescription,
  url: galleryUrl,
  discordEmbedScript: createDiscordEmbedScript(galleryDiscordEmbed),
}
