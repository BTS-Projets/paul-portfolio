# Portfolio professionnel de Paul Muller

Portfolio statique de soutenance de Paul Muller, étudiant en BTS SIO option SLAM (2025-2027). Le site privilégie une lecture claire sur vidéo-projecteur : profil, parcours, compétences, expérience, veille et tableau de synthèse officiel.

Les réalisations BTS détaillées sont présentées séparément sur [bts.paulmuller.dev](https://bts.paulmuller.dev/).

## Stack

- Svelte 5 et SvelteKit 3 avec runes
- TypeScript strict et Vite
- `@sveltejs/adapter-static`
- PDF.js (`pdfjs-dist`) pour l’aperçu PDF unifié
- Bootstrap Icons (imports SVG ciblés)
- CSS natif
- Prettier et `svelte-check`
- GitHub Pages

Le projet requiert Node.js 26 ou supérieur (défini dans `.node-version` et `package.json`). La configuration SvelteKit se trouve dans `vite.config.ts` et les imports de modules internes utilisent `#lib`.

## Commandes

```bash
npm ci
npm run dev
npm run format:check
npm run format
npm run check
npm run build
```

Le build statique précompressé est généré dans `build/`.

## Organisation

```text
src/
├── lib/
│   ├── components/  Sidebar et composants réutilisables
│   ├── data/        Contenu éditorial typé
│   ├── sections/    Sections de la soutenance
│   ├── styles/      Design, responsive et impression
│   ├── types/       Modèles TypeScript
│   └── seo.ts       Métadonnées Open Graph, JSON-LD et Discord
├── routes/          Route statique, flux Markdown et layout global
└── app.html         Gabarit HTML global
static/
├── documents/       Documents explicitement destinés au public
├── images/
│   └── stage-bp2i/  Photos et vidéo du stage (originaux) et apercus/ (WebP)
├── CNAME            Domaine GitHub Pages
└── favicon.svg
```

Le modèle `Experience` accepte un `detailPath` et un `galleryPath` facultatifs parmi les chemins `experiences/...` générés par SvelteKit. Créer la page détaillée ou la galerie avant de renseigner son chemin.

## Maintenir le contenu

### Ajouter une expérience

Ajouter un objet conforme à `Experience` dans `src/lib/data/experiences.ts`. La page d’accueil reste synthétique : contexte, résumé, domaines et technologies. Renseigner `detailPath` uniquement lorsqu’une route détaillée existe réellement.

### Ajouter un média à la galerie du stage

La page `/experiences/stage-bp2i/galerie` affiche les médias déclarés dans `src/lib/data/galerieStage.ts`. Pour ajouter une photo :

1. Placer l’original dans `static/images/stage-bp2i/` après avoir retiré ses métadonnées de localisation (GPS).
2. Générer ses aperçus WebP dans `static/images/stage-bp2i/apercus/`, par exemple avec ImageMagick :

   ```bash
   magick photo.jpg -strip -resize 800x -quality 80 apercus/photo-800.webp
   magick photo.jpg -strip -resize 2400x -quality 82 apercus/photo-large.webp
   ```

3. Ajouter l’entrée correspondante (titre, description, date, chemins et dimensions) dans `galerieStage.ts`. Les chemins sont vérifiés par `npm run check`.

### Collecter et sélectionner les articles de veille

`npm run veille:collecter` exécute nativement `scripts/collect-watch.ts` avec Node.js 26 (sans dépendance externe) pour interroger le flux RSS **Cancer Currents** du National Cancer Institute et l’API **Europe PMC**. Il affiche les titres, les dates disponibles et les liens, classés par source et thème.

Le workflow [Collecter les articles de veille](.github/workflows/collect-watch.yml) prévoit la même collecte le lundi à 7 h 17, heure de Paris, dès que le fichier est sur la branche par défaut. Le résultat apparaît dans le résumé du workflow, qui accepte aussi un lancement manuel.

Après lecture des résultats, ajouter les articles retenus dans `src/lib/data/veille.ts` avec leur date, leur source, l’outil de collecte, une synthèse et une limite. Le build du portfolio utilise cette sélection vérifiée.

### Publier le tableau de synthèse E5

Placer le document officiel à l’emplacement exact :

```text
static/documents/tableau-synthese-e5.pdf
```

La section utilise un lecteur **PDF.js** (`pdfjs-dist`) thématisé, chargé à la demande avec ajustement automatique à la largeur sur tous les appareils, et fournit des liens d’ouverture et de téléchargement (avec repli `<object>` sans JavaScript). Aucun faux document ne doit être ajouté pour remplir cet emplacement.

## GitHub Pages et domaine

Le workflow `.github/workflows/deploy-pages.yml` installe les dépendances, vérifie le formatage et `svelte-check`, construit le site, puis publie `build/` avec les actions GitHub Pages officielles.

Le domaine `paulmuller.dev` reste déclaré dans `static/CNAME`. Le site est entièrement prérendu et les chemins d’assets restent compatibles avec GitHub Pages.

La page d’accueil publie ses métadonnées de partage et ses données structurées. `static/llms.txt` indique où trouver les ressources publiques. La version `/index.md` reprend les données du profil et des expériences au moment du build.

Discord lit l’aperçu à composants dans le HTML statique de l’accueil. Les balises Open Graph fournissent l’aperçu classique. L’[Embed Debugger de Discord](https://discord.com/developers/embeds) peut vérifier le rendu en ligne après le déploiement.

## Confidentialité

Aucune note brute, capture interne, ticket, code, lien privé, procédure ou donnée d’infrastructure issue d’un stage ne doit être commitée. Seuls les documents explicitement préparés pour une publication publique peuvent être placés dans `static/`.

Les informations restant à compléter sont centralisées dans [CONTENT_TODO.md](CONTENT_TODO.md).
