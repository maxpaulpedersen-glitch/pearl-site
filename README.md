# Pearl, fleuriste à Genève

Site statique en [Astro](https://astro.build) 7, CSS maison, JavaScript uniquement là où il sert
(menu mobile, statut « Ouvert / Fermé », apparitions au défilement).

## Commandes

```bash
npm install            # une seule fois
npm run dev            # développement : http://localhost:4321
npm run build          # génère dist/
npm run preview        # sert dist/ comme en production
npm run check          # vérifie les types (astro check)
npm run seo            # après un build : contrôle titres, descriptions, Open Graph, JSON-LD, sitemap, robots.txt
npm run placeholders   # régénère PLACEHOLDERS.md (crochets restant à remplir)
```

Node 22.23.4 à 24 (Node 26 non essayé). Les variables d'environnement sont décrites dans `.env.example`.

## Mise en ligne

Voir `DEPLOIEMENT.md` : GitHub, projet Vercel, variables d'environnement, mesure d'audience, domaine.

## Contrôle qualité

`npm run check` (types) et `npm run seo` sont dans le projet. Lighthouse et axe-core ont été lancés depuis un
dossier de travail à part, sans être ajoutés aux dépendances. Pour les rejouer sur le site publié :

```bash
npx lighthouse https://pearl-fleuriste.com/ --only-categories=performance,accessibility,best-practices,seo
```

Les résultats de l'étape 6 (scores, défauts corrigés, ce qui reste à vérifier en ligne) sont résumés à la fin de `PLACEHOLDERS.md`.

## Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| Adresses, téléphones, e-mails, **horaires**, réseaux sociaux, citation | `src/data/boutiques.ts` (source unique : pages, pied de page, statut ouvert/fermé) |
| Liens du menu et du pied de page | `src/data/navigation.ts` |
| Titre et description d'une page (Google) | prop `titre` / `description` de `<Base>`, en tête de chaque page de `src/pages/` |
| Données structurées (Google : horaires, adresse, position) | `src/lib/jsonld.ts` (les valeurs viennent de `src/data/boutiques.ts`) |
| Image de partage (WhatsApp, Facebook…) | `public/og-pearl.jpg`, refaite par `node scripts/og-image.mjs` |
| Icônes (onglet, écran d'accueil du téléphone) | `public/favicon.svg`, puis `node scripts/icones.mjs` |
| Couleurs, tailles de titres, espacements | `src/styles/tokens.css` |
| Boutons, surtitres, tableau d'horaires | `src/styles/composants.css` |
| Calcul « Ouvert jusqu'à 19 h » (heure de Genève) | `src/lib/horaires.ts` |
| En-tête, pied de page, barre fixe du téléphone | `src/components/` |
| Polices | `src/assets/fonts/` + `astro.config.mjs` (auto-hébergées, licence OFL) |

## Conventions

- Français partout dans le code et les textes ; espaces insécables (` `) dans « 9 h », « 022 735 60 61 ».
- Aucune animation sans `prefers-reduced-motion` : la règle globale est dans `src/styles/base.css`.
- `or-texte` (#7A6A43) est le seul or autorisé pour du petit texte ; `--or` est réservé au décor.
- Jamais de faux avis, faux compte à rebours, faux stock ni prix barré fictif (loi suisse contre la concurrence déloyale).
